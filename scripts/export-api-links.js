#!/usr/bin/env node
/**
 * 批量导出独立权限接口文档链接到单个文本文件
 *
 * 用法:
 *   node scripts/export-api-links.js
 *   node scripts/export-api-links.js -o api-links.txt
 *   node scripts/export-api-links.js --base-url https://tinysharedoc.pages.dev
 */

const fs = require('fs');
const path = require('path');
const {
  ROOT,
  DEFAULT_DOC_BASE_URL,
  loadApiConfig,
  getSoloApis,
  formatApiLinkLine,
} = require('./lib/doc-export-shared');

const DEFAULT_OUTPUT = path.join(ROOT, 'api-links.txt');

function parseArgs(argv) {
  const opts = { baseUrl: DEFAULT_DOC_BASE_URL, output: DEFAULT_OUTPUT };
  for (let i = 2; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === '-o' || arg === '--output') {
      opts.output = path.resolve(process.cwd(), argv[++i]);
    } else if (arg === '--base-url') {
      opts.baseUrl = argv[++i].replace(/\/$/, '');
    } else if (arg === '-h' || arg === '--help') {
      console.log(`用法: node scripts/export-api-links.js [选项]

选项:
  -o, --output <file>     输出文件路径（默认: api-links.txt）
  --base-url <url>        文档站根地址（默认: ${DEFAULT_DOC_BASE_URL}）
  -h, --help              显示帮助`);
      process.exit(0);
    } else {
      console.error(`未知参数: ${arg}`);
      process.exit(1);
    }
  }
  return opts;
}

function main() {
  const { baseUrl, output } = parseArgs(process.argv);
  const soloApis = getSoloApis(loadApiConfig());
  const lines = soloApis.map((api) => formatApiLinkLine(api, baseUrl));

  fs.writeFileSync(output, lines.join('\n') + '\n', 'utf8');
  console.log(`已导出 ${lines.length} 个独立权限接口到 ${output}`);
}

main();