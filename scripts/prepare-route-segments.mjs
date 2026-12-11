import { createHash } from 'node:crypto';
import { constants, createReadStream } from 'node:fs';
import { copyFile, readdir, readFile, rename, rm, stat, writeFile } from 'node:fs/promises';
import path from 'node:path';

// Next's Windows exporter can leave path separators in segment filenames.
// Its client requests the same segment using dots between path components.
const output = path.resolve('out');
const entries = await readdir(output, { recursive: true, withFileTypes: true });
const routeDirs = new Set(entries
  .filter(entry => entry.isFile() && entry.name === '__next._tree.txt')
  .map(entry => entry.parentPath));

for (const entry of entries) {
  if (!entry.isDirectory() || !entry.name.startsWith('__next.') || !routeDirs.has(entry.parentPath)) continue;
  const nested = await readdir(path.join(entry.parentPath, entry.name), { recursive: true, withFileTypes: true });
  for (const segment of nested) {
    if (!segment.isFile() || !segment.name.endsWith('.txt')) continue;
    const source = path.join(segment.parentPath, segment.name);
    const filename = path.relative(entry.parentPath, source).split(path.sep).join('.');
    const target = path.join(entry.parentPath, filename);
    try {
      await copyFile(source, target, constants.COPYFILE_EXCL);
    } catch (error) {
      if (error.code !== 'EEXIST') throw error;
      const [existing, expected] = await Promise.all([readFile(target), readFile(source)]);
      if (!existing.equals(expected)) throw new Error('정적 경로 데이터가 일치하지 않습니다: ' + target);
    }
  }
}

// Give these listings their first-paint styles in the initial document. The
// preloaded photo can download before the client requests the shared CSS files.
// Keep data-href to identify the inlined styles during hydration.
const priorityListings = ['Heat_Cooker', 'Refrigerating_Appliances', 'Disinfection_Equipment'];
const stylesheetTag = /<link rel="stylesheet" href="(\/_next\/static\/chunks\/[\w.-]+\.css)" data-precedence="next"\s*\/>/g;
const stylesheetContents = new Map();
for (const category of priorityListings) {
  const file = path.join(output, 'Introduction_to_Item', category + '.html');
  const html = await readFile(file, 'utf8');
  const headEnd = html.indexOf('</head>');
  if (headEnd < 0) continue;
  const head = html.slice(0, headEnd);
  for (const [, href] of head.matchAll(stylesheetTag)) {
    if (stylesheetContents.has(href)) continue;
    const css = await readFile(path.join(output, href.slice(1)), 'utf8');
    // Keep external CSS when its URLs could depend on the stylesheet location.
    stylesheetContents.set(href, /@import\b|\burl\(|<\/style\b/i.test(css) ? null : css);
  }
  const inlined = head.replace(stylesheetTag, (tag, href) => {
    const css = stylesheetContents.get(href);
    return css ? `<style data-precedence="next" data-href="${href}">${css}</style>` : tag;
  });
  if (inlined !== head) await writeFile(file, inlined + html.slice(headEnd));
}

// Match serve-handler's strong ETag without hashing each PDF on first access.
const pdfEtags = {};
for (const entry of entries) {
  if (!entry.isFile() || path.extname(entry.name) !== '.pdf') continue;
  const file = path.join(entry.parentPath, entry.name);
  const { size, mtimeMs, ctimeMs } = await stat(file);
  const hash = createHash('sha1').update('.pdf-');
  for await (const chunk of createReadStream(file)) hash.update(chunk);
  const route = '/' + path.relative(output, file).split(path.sep).join('/');
  pdfEtags[route] = { size, mtimeMs, ctimeMs, etag: '"' + hash.digest('hex') + '"' };
}

const tagsFile = path.join(output, 'pdf-etags.json');
const temporary = tagsFile + '.' + process.pid + '.tmp';
try {
  await writeFile(temporary, JSON.stringify(pdfEtags));
  await rename(temporary, tagsFile);
} finally {
  await rm(temporary, { force: true });
}
