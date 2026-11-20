#!/usr/bin/env node
/**
 * 本地预览文档站，并把 /api/* 反代到 tt-query（与 Cloudflare Pages Function 行为一致）。
 *
 *   node scripts/dev-server.js
 *   TTQUERY_ORIGIN=http://127.0.0.1:10001 node scripts/dev-server.js
 *   PORT=8080 node scripts/dev-server.js
 */
'use strict';

const http = require('http');
const fs = require('fs');
const path = require('path');
const { URL } = require('url');

const ROOT = path.resolve(__dirname, '..');
const PORT = Number(process.env.PORT) || 8080;
const ORIGIN = (process.env.TTQUERY_ORIGIN || 'http://127.0.0.1:10001').replace(/\/$/, '');

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
};

function readBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    req.on('data', c => chunks.push(c));
    req.on('end', () => resolve(Buffer.concat(chunks)));
    req.on('error', reject);
  });
}

async function proxyApi(req, res) {
  const dest = ORIGIN + req.url;
  let body;
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    body = await readBody(req);
  }
  const headers = { ...req.headers, host: new URL(ORIGIN).host };
  delete headers['connection'];
  try {
    const upstream = await fetch(dest, { method: req.method, headers, body, redirect: 'manual' });
    if (upstream.status >= 300 && upstream.status < 400) {
      const loc = upstream.headers.get('location') || '';
      res.writeHead(502, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end(`上游返回重定向（${upstream.status}）→ ${loc}\n请检查 TTQUERY_ORIGIN 是否指向可用的 tt-query。\n`);
      return;
    }
    const buf = Buffer.from(await upstream.arrayBuffer());
    const outHeaders = {};
    upstream.headers.forEach((v, k) => { outHeaders[k] = v; });
    res.writeHead(upstream.status, outHeaders);
    res.end(buf);
  } catch (e) {
    res.writeHead(502, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end(`反代失败：${e.message}\n目标：${dest}\n`);
  }
}

function serveStatic(req, res) {
  let rel = decodeURIComponent(new URL(req.url, 'http://local').pathname);
  if (rel === '/') rel = '/index.html';
  const file = path.normalize(path.join(ROOT, rel));
  if (!file.startsWith(ROOT) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Not Found');
    return;
  }
  const ext = path.extname(file);
  res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
  fs.createReadStream(file).pipe(res);
}

const server = http.createServer(async (req, res) => {
  if (req.url.startsWith('/api/')) {
    await proxyApi(req, res);
    return;
  }
  serveStatic(req, res);
});

server.listen(PORT, '127.0.0.1', () => {
  console.log(`tinysharedoc → http://127.0.0.1:${PORT}/`);
  console.log(`/api/* 反代 → ${ORIGIN}`);
});
