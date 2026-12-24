#!/usr/bin/env node
/**
 * 从 tinysharedoc 调用服务仓 gen-doc（与 ttshare-doc 相同数据源，Python 示例用 tinyshare SDK）。
 */
'use strict';

const fs = require('fs');
const path = require('path');
const { spawnSync } = require('child_process');

const docRoot = path.resolve(__dirname, '..');
const serviceRoot = path.resolve(docRoot, '../../50-ttshare_service_go');
const ttshareDocRoot = path.join(serviceRoot, 'ttshare-doc');
const generator = path.join(serviceRoot, 'scripts', 'gen-doc.js');
const extra = process.argv.slice(2);

const r = spawnSync(process.execPath, [generator, ...extra], {
  cwd: serviceRoot,
  stdio: 'inherit',
});

if (typeof r.status !== 'number' || r.status !== 0) {
  process.exit(typeof r.status === 'number' ? r.status : 1);
}

if (extra.includes('--check')) {
  process.exit(0);
}

/** 将 ttshare-doc 生成物拷入本仓并替换品牌与 pip 源。 */
function adaptTtshareToTinyshare(text) {
  return text
    .replace(/import ttshare as (ts|tt)\b/g, 'import tinyshare as $1')
    .replace(/https:\/\/ttsharedoc\.pages\.dev\//g, 'https://tinysharedoc.pages.dev/');
}

const generated = [
  ['api-config.js', path.join(docRoot, 'api-config.js')],
  ['doc-data/apis.js', path.join(docRoot, 'doc-data/apis.js')],
  ['doc-data/overview.js', path.join(docRoot, 'doc-data/overview.js')],
];

for (const [rel, dest] of generated) {
  const src = path.join(ttshareDocRoot, rel);
  if (!fs.existsSync(src)) {
    console.error(`生成文件缺失：${src}`);
    process.exit(1);
  }
  const raw = fs.readFileSync(src, 'utf8');
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.writeFileSync(dest, adaptTtshareToTinyshare(raw), 'utf8');
}

console.log('已同步到 tinysharedoc（tinyshare SDK 示例）');