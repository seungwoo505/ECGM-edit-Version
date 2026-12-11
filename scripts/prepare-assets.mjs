import { createWriteStream } from 'node:fs';
import { mkdir, readFile, readdir, rename, rm, stat, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { pipeline } from 'node:stream/promises';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import yauzl from 'yauzl';
import { avifWidths, fitWidths, isProductPhoto, thumbnailWidths } from '../src/components/image-variants.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const publicDir = path.join(root, 'public');
const imageDir = path.join(publicDir, 'image');
const outputDir = path.join(publicDir, 'optimized');
const manifestPath = path.join(root, 'src/components/image-sizes.json');
const scriptTime = (await stat(fileURLToPath(import.meta.url))).mtimeMs;
const variantTime = (await stat(new URL('../src/components/image-variants.mjs', import.meta.url))).mtimeMs;
const sizes = {};

async function fresh(file, sourceTime) {
  const output = await stat(file).catch(() => null);
  return output?.size > 0 && output.mtimeMs >= sourceTime;
}

async function saveImage(image, target, fallback) {
  const temporary = target + '.' + process.pid + '.tmp';
  try {
    const { size } = await image.toFile(temporary);
    if (fallback && size > fallback.byteLimit) await fallback.save(temporary);
    await rename(temporary, target);
  } finally {
    await rm(temporary, { force: true });
  }
}

async function saveProductAvif(photo, width, size, output) {
  const options = { effort: 6, chromaSubsampling: '4:2:0' };
  const quality = size <= 240 || (size === 432 && width > size) || size === 480 ? 55 : 66;
  const phoneDetail = size >= 320 && size <= 432;
  const byteLimit = phoneDetail ? 6000 : 8 * 1024;
  // Keep the highest quality that fits the transfer budget, down to a floor.
  const candidates = phoneDetail ? [55, 43, 39, 36, 33] : size > 432 && size <= 480 ? [43] : [];
  const retries = candidates.filter(candidate => candidate < quality);
  const fallback = retries.length ? {
    byteLimit,
    async save(target) {
      if (retries.length === 1) {
        await photo.clone().avif({ ...options, quality: retries[0] }).toFile(target);
        return;
      }
      // Reuse the oriented, resized pixels for multiple quality attempts.
      const { data, info } = await photo.clone().raw().toBuffer({ resolveWithObject: true });
      const { width, height, channels } = info;
      const pixels = sharp(data, { raw: { width, height, channels } });
      let result;
      for (const quality of retries) {
        result = await pixels.clone().avif({ ...options, quality }).toBuffer();
        if (result.length <= byteLimit) break;
      }
      await writeFile(target, result);
    },
  } : undefined;
  await saveImage(photo.clone().avif({ ...options, quality }), output, fallback);
}

async function prepareImage(relative) {
  const input = path.join(imageDir, relative);
  const { width, height } = (await sharp(input).metadata()).autoOrient;
  const source = '/image/' + relative.split(path.sep).join('/');
  sizes[source] = [width, height];
  const base = path.join(outputDir, relative);
  await mkdir(path.dirname(base), { recursive: true });
  const modified = Math.max((await stat(input)).mtimeMs, scriptTime, variantTime);
  const resized = size => sharp(input).autoOrient().resize({ width: size, withoutEnlargement: true });
  for (const size of fitWidths(width, [...thumbnailWidths(source, width), 1280])) {
    const output = base + '.' + size + '.webp';
    if (await fresh(output, modified)) continue;
    await saveImage(resized(size).webp({ quality: 80 }), output);
  }
  const thumbnails = avifWidths(source, width, 'thumbnail');
  const previews = avifWidths(source, width, 'preview');
  const details = avifWidths(source, width, 'detail');
  for (const size of new Set([...thumbnails, ...previews, ...details])) {
    const output = base + '.' + size + '.avif';
    if (await fresh(output, modified)) continue;
    // Encode small gallery tiles separately from the larger, zoomable images.
    const documentTile = source.startsWith('/image/인증서/') && size === 224;
    const installationTile = source.startsWith('/image/시공사진/') && size === 336;
    if (documentTile || installationTile) {
      await saveImage(resized(size).avif({
        quality: documentTile ? 44 : 38, effort: 6, chromaSubsampling: '4:2:0',
      }), output);
      continue;
    }
    // Installation photos use a continuous-tone thumbnail. Keep the higher
    // quality for model markings, line drawings and certificate lettering.
    const quality = source.startsWith('/image/시공사진/') ? 56 : 66;
    const image = resized(size);
    if (isProductPhoto(source)) {
      // Product cards use multiply blending. White represents the transparent
      // background there, so thumbnails need no separate alpha channel.
      await saveProductAvif(image.flatten({ background: '#fff' }), width, size, output);
    } else {
      await saveImage(image.avif({ quality, effort: 3 }), output);
    }
  }
}

// Each worker decodes one original at a time, including on small build machines.
const sources = (await readdir(imageDir, { recursive: true }))
  .filter(name => /\.(?:png|jpe?g)$/i.test(name));
const queue = sources.values();
async function worker() {
  for (const relative of queue) await prepareImage(relative);
}
await Promise.all([worker(), worker(), worker()]);

const entries = Object.entries(sizes).sort(([a], [b]) => a < b ? -1 : a > b ? 1 : 0);
const manifest = '{\n' + entries.map(([name, size]) =>
  '  ' + JSON.stringify(name) + ': ' + JSON.stringify(size)).join(',\n') + '\n}\n';
if (await readFile(manifestPath, 'utf8').catch(() => '') !== manifest) {
  const temporary = manifestPath + '.' + process.pid + '.tmp';
  await writeFile(temporary, manifest);
  await rename(temporary, manifestPath);
}

// The original banners put the equipment on the left and reserve the right for copy.
for (const slide of [1, 2, 3, 4]) {
  const input = path.join(imageDir, '메인', 'slide' + slide + '.png');
  const modified = Math.max((await stat(input)).mtimeMs, scriptTime);
  for (const variant of [640, 1280, 1920, 'mobile', 'mobile-square']) {
    const base = path.join(outputDir, 'hero-' + slide + '-' + variant);
    const photo = sharp(input);
    if (variant === 'mobile-square') {
      // Under 441 CSS px the centered cover crop shows only this part of the mobile banner.
      photo.extract({ left: 256, top: 0, width: 400, height: 400 });
    } else if (variant === 'mobile') {
      photo.extract({ left: 112, top: 0, width: 688, height: 400 });
    } else {
      photo.resize({ width: variant, withoutEnlargement: true });
    }
    if (!await fresh(base + '.avif', modified)) {
      // The compact crop sits under the mobile contrast gradient. Keep its
      // native resolution and spend fewer bytes on fine colour differences.
      const avif = variant === 'mobile-square'
        ? { quality: 40, effort: 7, chromaSubsampling: '4:2:0' }
        : { quality: 61, effort: 4 };
      await saveImage(photo.clone().avif(avif), base + '.avif');
    }
    if (!await fresh(base + '.webp', modified)) {
      await saveImage(photo.webp({ quality: 82 }), base + '.webp');
    }
  }
}

// Art-direct the installation panorama separately from the uncropped gallery
// original. The mobile crop keeps the centre workbench and ovens in view.
const overview = path.join(imageDir, '시공사진', '시공사진31.jpg');
const overviewTime = Math.max((await stat(overview)).mtimeMs, scriptTime);
for (const width of [400, 800, 1280, 1920]) {
  const mobile = width === 400;
  const height = mobile ? 204 : Math.round(width / 3.16);
  const base = path.join(outputDir, 'construction-overview-' + width);
  const crop = sharp(overview).autoOrient().resize(width, height, { fit: 'cover', position: 'centre' });
  if (!await fresh(base + '.avif', overviewTime)) {
    await saveImage(crop.clone().avif({
      quality: mobile ? 36 : 52, effort: 6, chromaSubsampling: '4:2:0',
    }), base + '.avif');
  }
  if (!await fresh(base + '.webp', overviewTime)) {
    await saveImage(crop.webp({ quality: 80 }), base + '.webp');
  }
}

async function prepareCatalog() {
  const directory = path.join(publicDir, 'download');
  const target = path.join(directory, 'e-억조카다록.pdf');
  const archive = path.join(directory, 'e-억조카다록.zip');
  if (await fresh(target, (await stat(archive)).mtimeMs)) return;
  const zip = await new Promise((resolve, reject) => yauzl.open(archive,
    { lazyEntries: true, decodeStrings: false }, (error, file) => error ? reject(error) : resolve(file)));
  const temporary = target + '.' + process.pid + '.tmp';
  try {
    const entry = await new Promise((resolve, reject) => {
      zip.on('error', reject);
      zip.on('end', () => reject(new Error('카탈로그 ZIP에서 PDF를 찾을 수 없습니다.')));
      zip.on('entry', item => {
        if (item.fileName.toString('latin1').toLowerCase().endsWith('.pdf')) resolve(item);
        else zip.readEntry();
      });
      zip.readEntry();
    });
    const stream = await new Promise((resolve, reject) =>
      zip.openReadStream(entry, (error, data) => error ? reject(error) : resolve(data)));
    await pipeline(stream, createWriteStream(temporary));
    await rename(temporary, target);
  } finally {
    zip.close();
    await rm(temporary, { force: true });
  }
}
await prepareCatalog();
console.log('이미지 ' + sources.length + '개, 홈 배너 4개, 카탈로그 PDF를 준비했습니다.');
