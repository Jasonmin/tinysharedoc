#!/usr/bin/env node
/**
 * 批量导出独立权限接口文档链接，每个接口一个文件
 *
 * 用法:
 *   node scripts/export-api-links-dir.js
 *   node scripts/export-api-links-dir.js -o api-links
 *   node scripts/export-api-links-dir.js --base-url https://tinysharedoc.pages.dev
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

const DEFAULT_OUTPUT_DIR = path.join(ROOT, 'api-links');

function parseArgs(argv) {
  const opts = { baseUrl: DEFAULT_DOC_BASE_URL, outputDir: DEFAULT_OUTPUT_DIR };
  for (let i = 2; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === '-o' || arg === '--output') {
      opts.outputDir = path.resolve(process.cwd(), argv[++i]);
    } else if (arg === '--base-url') {
      opts.baseUrl = argv[++i].replace(/\/$/, '');
    } else if (arg === '-h' || arg === '--help') {
      console.log(`用法: node scripts/export-api-links-dir.js [选项]

选项:
  -o, --output <dir>      输出目录（默认: api-links）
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
  const { baseUrl, outputDir } = parseArgs(process.argv);
  const soloApis = getSoloApis(loadApiConfig());

  fs.mkdirSync(outputDir, { recursive: true });

  soloApis.forEach((api) => {
    const filePath = path.join(outputDir, `${api.id}.txt`);
    const line = `${formatApiLinkLine(api, baseUrl)}\n`;
    fs.writeFileSync(filePath, line, 'utf8');
  });

  console.log(`已导出 ${soloApis.length} 个独立权限接口链接到 ${outputDir}/`);
}

main();