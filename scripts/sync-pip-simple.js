#!/usr/bin/env node
/**
 * 根据 packages/tinyshare 下的 wheel 生成 PEP 503 simple 索引页。
 * 更新包版本后：把新 whl/tar.gz 放进 packages/tinyshare/，再执行 node scripts/sync-pip-simple.js
 */
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const pkgDir = path.join(root, 'packages', 'tinyshare');
const outDir = path.join(root, 'simple', 'tinyshare');
const outFile = path.join(outDir, 'index.html');

const wheels = fs
  .readdirSync(pkgDir)
  .filter((f) => f.endsWith('.whl'))
  .sort();

if (wheels.length === 0) {
  console.error(`no .whl in ${pkgDir}`);
  process.exit(1);
}
const wheel = wheels[wheels.length - 1];
fs.mkdirSync(outDir, { recursive: true });
const html = `<!DOCTYPE html>
<html>
  <body>
    <a href="../../packages/tinyshare/${wheel}">${wheel}</a>
  </body>
</html>
`;
fs.writeFileSync(outFile, html);
console.log(`wrote ${outFile} -> ${wheel}`);