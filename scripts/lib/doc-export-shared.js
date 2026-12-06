const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.resolve(__dirname, '../..');
const DEFAULT_DOC_BASE_URL = 'https://tinysharedoc.pages.dev';

function runInSandbox(code, context) {
  const patched = code.replace(/^const (API_CONFIG|NAV_STRUCTURE|SITE_CONFIG)\s*=/gm, '$1 =');
  vm.runInContext(patched, context);
}

/** 加载 api-config.js 与 doc-data/apis.js 中的 API_CONFIG */
function loadApiConfig() {
  const context = { API_CONFIG: [], NAV_STRUCTURE: [], SITE_CONFIG: {} };
  vm.createContext(context);
  runInSandbox(fs.readFileSync(path.join(ROOT, 'api-config.js'), 'utf8'), context);
  runInSandbox(fs.readFileSync(path.join(ROOT, 'doc-data/apis.js'), 'utf8'), context);
  return context.API_CONFIG;
}

/** 独立权限接口（生成器写入 source: solo） */
function getSoloApis(apiConfig) {
  return apiConfig
    .filter((api) => api && api.source === 'solo' && api.id)
    .sort((a, b) => a.id.localeCompare(b.id));
}

function formatApiLinkLine(api, baseUrl) {
  const title = api.title || api.id;
  return `${title}: ${baseUrl}/#${api.id}`;
}

module.exports = {
  ROOT,
  DEFAULT_DOC_BASE_URL,
  loadApiConfig,
  getSoloApis,
  formatApiLinkLine,
};