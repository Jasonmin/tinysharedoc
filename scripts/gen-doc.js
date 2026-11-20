#!/usr/bin/env node
/**
 * 从 tinysharedoc 调用服务仓 gen-doc（与 ttshare-doc 相同数据源，Python 示例用 tinyshare SDK）。
 */
'use strict';

const { spawnSync } = require('child_process');
const path = require('path');

const docRoot = path.resolve(__dirname, '..');
const serviceRoot = path.resolve(docRoot, '../../50-ttshare_service_go');
const generator = path.join(serviceRoot, 'scripts', 'gen-doc.js');
const extra = process.argv.slice(2);

const env = {
  ...process.env,
  DOC_OUT: docRoot,
  DOC_PY_SDK: 'tinyshare',
};

const r = spawnSync(process.execPath, [generator, ...extra], {
  cwd: serviceRoot,
  stdio: 'inherit',
  env,
});

process.exit(typeof r.status === 'number' ? r.status : 1);