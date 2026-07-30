/**
 * server/static-server.js
 * ------------------------------------------------------------------
 * Простейший статик-сервер на чистом Node.js (без внешних зависимостей).
 *
 * Раздаёт:
 *   /            -> client/index.html
 *   /client/...  -> файлы из папки client/
 *   /common/...  -> файлы из папки common/ (общий конфиг для сервера и браузера)
 *
 * Запуск:
 *   node server/static-server.js
 *
 * Настройки (порт, host, список раздаваемых папок) берутся
 * из common/config.js, чтобы не дублировать их в двух местах.
 */

const http = require('http');
const path = require('path');
const fs = require('fs');

const AppConfig = require('../common/config');

const PROJECT_ROOT = path.resolve(__dirname, '..');

const MIME_TYPES = {
    '.html': 'text/html; charset=utf-8',
    '.js': 'text/javascript; charset=utf-8',
    '.css': 'text/css; charset=utf-8',
    '.json': 'application/json; charset=utf-8',
    '.svg': 'image/svg+xml',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.ico': 'image/x-icon',
};

/**
 * Проверяет, что resolvedPath находится внутри allowedRoot.
 * Защита от directory traversal (../../etc/passwd и т.п.).
 */
function isPathInside(resolvedPath, allowedRoot) {
    const relative = path.relative(allowedRoot, resolvedPath);
    return relative && !relative.startsWith('..') && !path.isAbsolute(relative);
}

/**
 * Превращает URL запроса в абсолютный путь файла на диске,
 * либо возвращает null, если путь запрещён/не найден.
 */
function resolveRequestedFile(requestUrl) {
    const decodedUrl = decodeURIComponent(requestUrl.split('?')[0]);

    // Главная страница
    if (decodedUrl === '/' || decodedUrl === '') {
        return path.join(PROJECT_ROOT, 'client', 'index.html');
    }

    // Разрешаем только те корни, что перечислены в common/config.js
    const allowedRoots = AppConfig.server.staticRoots; // ['client', 'common']
    const firstSegment = decodedUrl.split('/')[1];

    if (!allowedRoots.includes(firstSegment)) {
        return null;
    }

    const candidate = path.join(PROJECT_ROOT, decodedUrl);
    const allowedRootPath = path.join(PROJECT_ROOT, firstSegment);

    if (!isPathInside(candidate, allowedRootPath) && candidate !== allowedRootPath) {
        return null;
    }

    return candidate;
}

function sendFile(res, filePath) {
    fs.readFile(filePath, (err, data) => {
        if (err) {
            res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
            res.end('404 — файл не найден: ' + filePath);
            return;
        }

        const ext = path.extname(filePath).toLowerCase();
        const contentType = MIME_TYPES[ext] || 'application/octet-stream';

        res.writeHead(200, { 'Content-Type': contentType });
        res.end(data);
    });
}

function createServer() {
    return http.createServer((req, res) => {
        const filePath = resolveRequestedFile(req.url);

        if (!filePath) {
            res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
            res.end('403 — доступ запрещён');
            return;
        }

        fs.stat(filePath, (err, stats) => {
            if (err) {
                res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
                res.end('404 — не найдено');
                return;
            }

            if (stats.isDirectory()) {
                sendFile(res, path.join(filePath, 'index.html'));
            } else {
                sendFile(res, filePath);
            }
        });
    });
}

function main() {
    const { port, host } = AppConfig.server;
    const server = createServer();

    server.listen(port, host, () => {
        console.log(`Сервер запущен: http://${host}:${port}/`);
        console.log(`Раздаются папки: ${AppConfig.server.staticRoots.join(', ')}`);
    });
}

if (require.main === module) {
    main();
}

module.exports = { createServer, resolveRequestedFile };
