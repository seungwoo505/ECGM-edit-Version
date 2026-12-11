import { createServer } from 'node:http';
import { createReadStream } from 'node:fs';
import { lstat, readFile } from 'node:fs/promises';
import { extname, join } from 'node:path';
import { Readable } from 'node:stream';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';
import compression from 'compression';
import serve from 'serve-handler';

const output = new URL('../out/', import.meta.url);
const load = async name => JSON.parse(await readFile(new URL(name, output), 'utf8'));
const routes = await load('legacy-product-routes.json');
const pdfEtags = await load('pdf-etags.json').catch(error => {
    if (error.code === 'ENOENT') return {};
    throw error;
});
const config = { ...await load('serve.json'), public: fileURLToPath(output), etag: true };
const compress = promisify(compression());
const pdfFiles = '**/*.[pP][dD][fF]';

function pdfRoute(pathname) {
    try {
        const decoded = decodeURIComponent(pathname);
        if (extname(decoded).toLowerCase() === '.pdf') return decoded;
    } catch {
        // The file handler sends the 400 response for invalid escapes.
    }
}

async function pdfConfig(request, route) {
    const settings = { ...config, headers: [...config.headers] };
    const tag = Object.hasOwn(pdfEtags, route) ? pdfEtags[route] : undefined;
    const file = tag && await lstat(join(config.public, route)).catch(() => undefined);
    const current = file?.isFile() && file.size === tag.size && file.mtimeMs === tag.mtimeMs && file.ctimeMs === tag.ctimeMs;
    const ifRange = request.headers['if-range'];

    // Resume only the same exported representation. An outdated or unverifiable
    // validator falls back to the whole file instead of splicing two versions.
    if (request.method !== 'GET' || (ifRange && (
        !current || (ifRange !== tag.etag && ifRange !== file.mtime.toUTCString())
    ))) {
        delete request.headers.range;
    }
    if (current) {
        settings.etag = false;
        settings.headers.push({ source: pdfFiles, headers: [{ key: 'ETag', value: tag.etag }] });
    }
    return settings;
}

createServer(async (request, response) => {
    try {
        const url = new URL(request.url, 'http://localhost');
        const item = url.searchParams.get('item');
        const category = url.pathname.replace(/(?:\.html|\/)$/, '');
        if (item && Object.hasOwn(routes, category) && Object.hasOwn(routes[category], item)) {
            // Send the detail on the first request, including to no-JS clients.
            // The detail normalizes the address after hydration.
            const detail = routes[category][item];
            request.url = detail;
            response.setHeader('Content-Location', detail);
        } else if (url.searchParams.has('page') && (
            Object.hasOwn(routes, category) || category === '/Introduction_to_Item/Cooperative_Company'
        )) {
            const page = Number(url.searchParams.get('page'));
            if (Number.isSafeInteger(page) && page > 1) {
                const list = category + '/page/' + page;
                const html = await lstat(join(config.public, list + '.html')).catch(() => undefined);
                if (html?.isFile()) {
                    request.url = list;
                    response.setHeader('Content-Location', list);
                }
            }
        }
        await compress(request, response);
        const pdf = pdfRoute(url.pathname);
        const settings = pdf ? await pdfConfig(request, pdf) : config;
        await serve(request, response, settings, {
            createReadStream(file, options) {
                // The handler omits options for hashing and supplies them for the response body.
                if (pdf && options) {
                    if (response.statusCode === 416) {
                        // serve-handler has set Content-Range but would still stream the whole file.
                        settings.etag = false;
                        settings.headers.push({ source: pdfFiles, headers: [{ key: 'Content-Length', value: '0' }] });
                        return Readable.from([]);
                    }
                    if (request.method === 'HEAD') return Readable.from([]);
                }
                const stream = createReadStream(file, options);
                // Browsers can cancel a gallery image or finish a 304 before the
                // handler consumes the stream. Release its file handle in both cases.
                const release = () => stream.destroy();
                response.once('close', release);
                stream.once('close', () => response.off('close', release));
                stream.once('error', error => response.destroy(error));
                if (response.destroyed) release();
                return stream;
            },
        });
    } catch (error) {
        console.error(error);
        if (!response.headersSent) response.writeHead(500);
        response.end();
    }
}).listen(3000, '127.0.0.1', () => console.log('http://127.0.0.1:3000'));
