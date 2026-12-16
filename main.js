/**
 * tinyshare 文档站前端（手工维护）
 *
 * 数据来源：
 *   api-config.js       SITE_CONFIG + NAV_STRUCTURE
 *   doc-data/*.js       每个文件 push 到 API_CONFIG
 */
(function () {
  'use strict';

  const TOKEN_STORAGE_KEY = 'tinyshare_doc_token';
  const DEVICE_ID_STORAGE_KEY = 'tinyshare_doc_device_id';
  const PLAYGROUND_STORAGE_PREFIX = 'tinyshare_doc_playground_';
  const SIDEBAR_W_KEY = 'tinyshare_doc_sidebar_w';
  const SIDEBAR_W_MIN = 220;
  const SIDEBAR_W_MAX = 480;
  const SIDEBAR_W_DEFAULT = 272;

  /* ------------------------------------------------------------ 工具函数 */

  /** 去掉错误/提示中的产品线内部名（tinyshare、minishare 及前缀）。 */
  function sanitizeUserFacingText(s) {
    if (s == null || s === '') return '';
    return String(s)
      .replace(/\b(?:tinyshare|minishare)\./gi, '')
      .replace(/\b(?:tinyshare|minishare)\b/gi, '')
      .replace(/\s{2,}/g, ' ')
      .trim();
  }

  function escapeHtml(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
    }[c]));
  }

  /** 把 ${PUBLIC_BASE} 之类的占位替换成实际地址。 */
  function withBase(text) {
    const base = (SITE_CONFIG.publicBase || location.origin).replace(/\/$/, '');
    return String(text == null ? '' : text).replace(/\$\{PUBLIC_BASE\}/g, base);
  }

  /** HTTPS 调用示例：公网基址由客服单独开通，示例仅替换为占位。 */
  function renderHttpsCallTab(httpCode) {
    const parts = [
      '<p class="hint">需要通过 <strong>HTTPS</strong> 方式调用，请联系客服。</p>',
      '<p class="hint">开通后将 HTTP 示例中的接入基址替换为客服提供的 HTTPS 地址；路径、请求方法与 JSON 体保持不变。</p>',
    ];
    const code = String(httpCode == null ? '' : httpCode).trim();
    if (code) {
      let sample = withBase(code);
      const pub = (SITE_CONFIG.publicBase || '').replace(/\/$/, '');
      if (pub && sample.includes(pub)) {
        sample = sample.split(pub).join('https://<HTTPS基址>');
      } else {
        sample = sample.replace(/https?:\/\/[^\s"'\\]+/g, 'https://<HTTPS基址>');
      }
      parts.push(renderCodeBlock(sample));
    }
    return parts.join('');
  }

  function apiById(id) {
    return API_CONFIG.find(a => a.id === id) || null;
  }

  /** 查询服务基址：SITE_CONFIG.queryBase 为空则同源。 */
  function queryBase() {
    const raw = (SITE_CONFIG.queryBase || '').trim().replace(/\/$/, '');
    return raw;
  }

  function isLocalHost() {
    return location.protocol === 'file:' ||
      location.hostname === 'localhost' ||
      location.hostname === '127.0.0.1';
  }

  /** 试调时实际请求的基址。 */
  function trialBase() {
    const b = queryBase();
    if (b) return b;
    if (isLocalHost()) return '';       // 本地直接起 http.server 时无后端
    return '';                          // 生产由反代把 /api 转到 tt-query
  }

  function publicQueryBase() {
    const raw = (SITE_CONFIG.publicBase || '').trim().replace(/\/$/, '');
    return raw;
  }

  /** HTTPS 文档站走同源 Pages Function（对齐 minidoc shouldUseApiProxy）。 */
  function shouldUseApiProxy() {
    if ((SITE_CONFIG.queryBase || '').trim()) return false;
    if (isLocalHost() || location.protocol === 'file:') return false;
    return location.protocol === 'https:';
  }

  /** 账户 user 试调：POST /api（api_name=user）。 */
  function userQueryUrl() {
    if (shouldUseApiProxy()) return '/api';
    const base = publicQueryBase() || trialBase();
    if (base) return `${base}/api`;
    return '/api';
  }

  function getToken() {
    try { return (localStorage.getItem(TOKEN_STORAGE_KEY) || '').trim(); } catch (e) { return ''; }
  }

  function setToken(v) {
    try { localStorage.setItem(TOKEN_STORAGE_KEY, v || ''); } catch (e) { /* ignore */ }
  }

  function randomDeviceId() {
    const a = new Uint8Array(16);
    if (window.crypto && crypto.getRandomValues) crypto.getRandomValues(a);
    else for (let i = 0; i < a.length; i++) a[i] = Math.floor(Math.random() * 256);
    return Array.from(a, b => b.toString(16).padStart(2, '0')).join('');
  }

  function getDeviceId() {
    try {
      let id = (localStorage.getItem(DEVICE_ID_STORAGE_KEY) || '').trim();
      if (!/^[a-zA-Z0-9_-]{8,64}$/.test(id)) {
        id = randomDeviceId();
        localStorage.setItem(DEVICE_ID_STORAGE_KEY, id);
      }
      return id;
    } catch (e) {
      return randomDeviceId();
    }
  }

  function docTrialClaimUrl() {
    if (shouldUseApiProxy()) return '/api/doc-trial';
    const base = publicQueryBase() || trialBase();
    if (base) return `${base}/api/doc-trial`;
    return '/api/doc-trial';
  }

  async function claimDocTrial() {
    const btn = document.getElementById('doc-trial-claim');
    const hint = document.getElementById('doc-trial-hint');
    const showHint = (text, cls) => {
      if (!hint) return;
      hint.hidden = !text;
      hint.textContent = text || '';
      hint.className = 'doc-trial-hint' + (cls ? ` ${cls}` : '');
    };
    if (btn) btn.disabled = true;
    showHint('正在领取…', '');
    try {
      const res = await fetch(docTrialClaimUrl(), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ device_id: getDeviceId() }),
      });
      const data = await res.json().catch(() => ({}));
      let msg = sanitizeUserFacingText(data.msg || data.message || data.error || '');
      if (!res.ok || !data.ok || !data.auth_code) {
        if (res.status === 403 && !msg) {
          msg = '您已经领取过试用码';
        }
        showHint(msg || `领取失败（${res.status}）`, 'is-error');
        return;
      }
      try { localStorage.setItem('tinyshare_doc_trial_claimed', String(Date.now())); } catch (e) { /* ignore */ }
      const tokenInput = document.getElementById('sidebar-token');
      setToken(data.auth_code);
      if (tokenInput) tokenInput.value = data.auth_code;
      showHint(data.msg || '试用码已写入左侧授权码', 'is-ok');
    } catch (e) {
      showHint('网络错误，请稍后重试', 'is-error');
    } finally {
      if (btn) btn.disabled = false;
    }
  }

  /* ------------------------------------------------------------ 导航渲染 */

  const searchState = { q: '' };
  const NAV_COLLAPSE_STORAGE = 'tinyshare_doc_nav_collapsed';

  function loadNavCollapsed() {
    try {
      const raw = localStorage.getItem(NAV_COLLAPSE_STORAGE);
      const arr = raw ? JSON.parse(raw) : [];
      return new Set(Array.isArray(arr) ? arr : []);
    } catch (e) {
      return new Set();
    }
  }

  function saveNavCollapsed(set) {
    try {
      localStorage.setItem(NAV_COLLAPSE_STORAGE, JSON.stringify([...set]));
    } catch (e) { /* ignore */ }
  }

  let navCollapsed = loadNavCollapsed();

  const LEGACY_DOC_IDS = {
    'key-info': 'user',
    // stock_basic 仅积分文档，不映射到 stock_list
    etf_basic: 'etf_list',
    cb_basic: 'cb_list',
    fut_basic: 'fut_list',
    hk_basic: 'hk_list',
    idx_basic: 'idx_list',
    us_basic: 'us_list',
    rt_min_daily: 'rt_min',
    rt_hk_min_daily: 'rt_hk_min',
    rt_etf_min_daily: 'rt_etf_min',
    rt_idx_min_daily: 'rt_idx_min',
    rt_cb_min_daily: 'rt_cb_min',
  };

  /** 文档路由 id：去掉 mini_ 前缀，并映射旧 basic 名为 *_list。 */
  function normalizeRouteId(id) {
    if (!id) return '';
    let s = String(id).trim();
    if (s.startsWith('mini_')) s = s.slice(5);
    return LEGACY_DOC_IDS[s] || s;
  }

  /** 旧锚点 python-api / http-api 合并为 call-api 的对应标签。 */
  function parseRouteFromHash(raw) {
    const s = String(raw || '').trim();
    if (s === 'http-api') return { id: 'call-api', guideTab: 'http' };
    if (s === 'python-api') return { id: 'call-api', guideTab: 'python' };
    return { id: normalizeRouteId(s), guideTab: null };
  }

  /** 对外展示的接口名。 */
  function displayApiName(api) {
    const raw = (api && (api.apiName || api.subtitle)) || '';
    return normalizeRouteId(String(raw));
  }

  /** 页顶接口名：实时分钟成对时与侧栏一致，展示 rt_min, rt_min_daily 等链接。 */
  function renderApiKeyHeader(api) {
    const peers = api && api.apiPeers;
    if (peers && peers.length > 1) {
      const links = peers.map((p) => {
        const cur = api.id === p.id ? ' is-current' : '';
        return `<a href="#${escapeHtml(p.id)}" class="api-key-link${cur}"><code>${escapeHtml(p.apiName)}</code></a>`;
      }).join('<span class="nav-code-sep">, </span>');
      return `<p class="api-key api-key-pair">${links}</p>`;
    }
    if (api && (api.subtitle || api.apiName)) {
      return `<p class="api-key"><code>${escapeHtml(displayApiName(api))}</code></p>`;
    }
    return '';
  }

  /** 归一化导航节点：叶子既可能是 id 字符串，也可能是 {id,title,subtitle} 对象。 */
  function leafApi(node) {
    if (typeof node === 'string') return apiById(node);
    if (node && typeof node === 'object' && node.id) {
      const found = apiById(node.id);
      if (found) return found;
      // 数据里有、API_CONFIG 里没有时，用节点自带信息兜底。
      return { id: node.id, title: node.title || node.id, subtitle: node.subtitle || '' };
    }
    return null;
  }

  function isPair(node) {
    return !!(node && Array.isArray(node.pair) && node.pair.length);
  }

  function isLeaf(node) {
    if (isPair(node)) return false;
    return typeof node === 'string' || (node && typeof node === 'object' && node.id);
  }

  /** 导航分组下的接口条目数（pair 按 pair 长度计）。 */
  function countNavLeaves(node) {
    if (!node) return 0;
    if (isPair(node)) return node.pair.length;
    if (isLeaf(node)) return leafApi(node) ? 1 : 0;
    return (node.children || []).reduce((sum, c) => sum + countNavLeaves(c), 0);
  }

  function matchNavItem(item, q) {
    if (!q) return true;
    const hay = [item.title, item.subtitle, item.id].filter(Boolean).join(' ').toLowerCase();
    return hay.includes(q);
  }

  /** 递归过滤导航树，保留有命中子项的分组。 */
  function filterNode(node, q) {
    if (isPair(node)) {
      if (!q) return node;
      const hay = [node.title, ...node.pair.flatMap((p) => [p.id, p.code, p.name])]
        .filter(Boolean).join(' ').toLowerCase();
      return hay.includes(q) ? node : null;
    }
    if (isLeaf(node)) {
      const api = leafApi(node);
      if (!api) return null;
      return matchNavItem(api, q) ? node : null;
    }
    const kids = (node.children || []).map(c => filterNode(c, q)).filter(Boolean);
    if (!kids.length) return null;
    return { title: node.title, children: kids };
  }

  function renderNavListInto(container, nodes) {
    if (!container) return;
    const q = searchState.q;
    const tree = nodes.map(n => filterNode(n, q)).filter(Boolean);
    container.innerHTML = tree.map(n => renderNavNode(n)).join('');
  }

  function renderNav() {
    renderNavListInto(document.getElementById('nav-list'), NAV_STRUCTURE);
  }

  function renderNavPair(node) {
    const ids = node.pair.map((p) => p.id);
    const rowActive = ids.some((id) => location.hash === '#' + id) ? ' is-active' : '';
    const codes = node.pair.map((p) => {
      const on = location.hash === '#' + p.id ? ' is-active' : '';
      return `<a href="#${escapeHtml(p.id)}" class="nav-code-link${on}" data-nav-id="${escapeHtml(p.id)}">${escapeHtml(p.code || p.id)}</a>`;
    }).join('<span class="nav-code-sep">, </span>');
    const titleId = ids[0];
    return `<li class="nav-item">
      <div class="nav-link${rowActive}" data-nav-id="${escapeHtml(ids.join(','))}">
        <a href="#${escapeHtml(titleId)}" class="nav-link-title nav-code-link" data-nav-id="${escapeHtml(titleId)}">${escapeHtml(node.title || titleId)}</a>
        <span class="nav-link-code">${codes}</span>
      </div>
    </li>`;
  }

  function renderNavNode(node, pathPrefix) {
    if (isPair(node)) return renderNavPair(node);
    if (isLeaf(node)) {
      const api = leafApi(node);
      if (!api) return '';
      const current = location.hash === '#' + api.id ? ' is-active' : '';
      const code = api.apiName ? displayApiName(api) : '';
      return `<li class="nav-item">
        <a href="#${escapeHtml(api.id)}" class="nav-link${current}" data-nav-id="${escapeHtml(api.id)}">
          <span class="nav-link-title">${escapeHtml(api.title)}</span>
          ${code ? `<span class="nav-link-code">${escapeHtml(code)}</span>` : ''}
        </a>
      </li>`;
    }
    const pathKey = pathPrefix ? `${pathPrefix}/${node.title}` : node.title;
    const storeKey = pathKey;
    const searching = !!searchState.q;
    const collapsed = !searching && navCollapsed.has(storeKey);
    const groupCount = countNavLeaves(node);
    const countBadge = groupCount > 0
      ? `<span class="nav-group-count" aria-label="${groupCount} 个接口">${groupCount}</span>` : '';
    return `<li class="nav-group${collapsed ? ' is-collapsed' : ''}" data-nav-group-key="${escapeHtml(storeKey)}">
      <button type="button" class="nav-group-toggle" aria-expanded="${collapsed ? 'false' : 'true'}">
        <span class="nav-group-chevron" aria-hidden="true"></span>
        <span class="nav-group-title">${escapeHtml(node.title)}</span>
        ${countBadge}
      </button>
      <ul class="nav-group-list">${(node.children || []).map(c => renderNavNode(c, pathKey)).join('')}</ul>
    </li>`;
  }

  function setNavGroupCollapsed(storeKey, collapsed) {
    if (!storeKey) return;
    if (collapsed) navCollapsed.add(storeKey);
    else navCollapsed.delete(storeKey);
    saveNavCollapsed(navCollapsed);
    document.querySelectorAll(`[data-nav-group-key="${CSS.escape(storeKey)}"]`).forEach(li => {
      li.classList.toggle('is-collapsed', collapsed);
      const btn = li.querySelector('.nav-group-toggle');
      if (btn) btn.setAttribute('aria-expanded', collapsed ? 'false' : 'true');
    });
  }

  function expandNavGroupsForId(id) {
    if (!id) return;
    document.querySelectorAll(`.nav-link[data-nav-id="${CSS.escape(id)}"], .nav-code-link[data-nav-id="${CSS.escape(id)}"]`).forEach(link => {
      let group = link.closest('.nav-group');
      while (group) {
        const key = group.getAttribute('data-nav-group-key');
        if (key) setNavGroupCollapsed(key, false);
        group = group.parentElement && group.parentElement.closest('.nav-group');
      }
    });
  }

  /* ------------------------------------------------------------ 内容渲染 */

  function renderParamTable(params) {
    if (!params || !params.length) return '';
    const showReq = params.some((p) => p && Object.prototype.hasOwnProperty.call(p, 'required'));
    const reqHead = showReq ? '<th>必选</th>' : '';
    return `<div class="section">
      <h3 class="section-title">请求参数</h3>
      <table class="params-table">
        <thead><tr><th>参数</th><th>类型</th>${reqHead}<th>说明</th></tr></thead>
        <tbody>${params.map(p => `
          <tr>
            <td><code>${escapeHtml(p.name)}</code></td>
            <td>${escapeHtml(p.type || '-')}</td>
            ${showReq ? `<td>${p.required ? 'Y' : 'N'}</td>` : ''}
            <td>${escapeHtml(p.desc || '')}</td>
          </tr>`).join('')}
        </tbody>
      </table>
    </div>`;
  }

  function renderReturnFieldsTable(fields) {
    if (!fields || !fields.length) return '';
    const showDefault = fields.some((f) => f && Object.prototype.hasOwnProperty.call(f, 'defaultShow'));
    const defHead = showDefault ? '<th>默认显示</th>' : '';
    return `<div class="section"><h3 class="section-title">返回字段说明</h3>
      <table class="params-table"><thead><tr><th>字段</th><th>类型</th>${defHead}<th>说明</th></tr></thead>
      <tbody>${fields.map(f => `<tr>
          <td><code>${escapeHtml(f.name)}</code></td>
          <td>${escapeHtml(f.type || '-')}</td>
          ${showDefault ? `<td>${f.defaultShow ? 'Y' : 'N'}</td>` : ''}
          <td>${escapeHtml(f.desc || '')}</td>
        </tr>`).join('')}
      </tbody></table></div>`;
  }

  function renderSourceRibbon(api) {
    const ribbon = api.sourceRibbon;
    if (!ribbon || !Array.isArray(ribbon.sources) || !ribbon.sources.length) return '';
    const title = ribbon.title ? `<p class="api-source-ribbon-title">${escapeHtml(ribbon.title)}</p>` : '';
    const list = ribbon.sources.map((s) => escapeHtml(String(s))).join(' · ');
    return `<div class="api-source-ribbon" role="note">${title}<p class="api-source-ribbon-sources">${list}</p></div>`;
  }

  function renderMetaTable(api) {
    if (!api.meta) return '';
    const hiddenMeta = new Set(['keyFields', 'account', 'note']);
    const rows = Object.entries(api.meta)
      .filter(([k, v]) => !hiddenMeta.has(k) && v != null && String(v).trim() !== '' && String(v) !== '-')
      .map(([k, v]) => {
        const label = {
          group: '分组', dateField: '日期字段', codeField: '代码字段',
          keyFields: '主键', account: '账户类', note: '备注',
        }[k] || k;
        return `<tr><td>${escapeHtml(label)}</td><td><code>${escapeHtml(String(v))}</code></td></tr>`;
      });
    if (!rows.length) return '';
    return `<div class="section">
      <h3 class="section-title">接口属性</h3>
      <table class="params-table"><tbody>${rows.join('')}</tbody></table>
    </div>`;
  }

  function playgroundStorageKey(pageId) {
    return PLAYGROUND_STORAGE_PREFIX + (pageId || 'default');
  }

  function playgroundFieldIds(pageId) {
    const safe = String(pageId || 'pg').replace(/[^a-zA-Z0-9_-]/g, '_');
    return {
      api: `${safe}-pg-api`,
      params: `${safe}-pg-params`,
      curl: `${safe}-pg-curl`,
      copy: `${safe}-pg-copy-curl`,
      samples: `${safe}-pg-samples`,
    };
  }

  function loadPlaygroundOpts(pageId) {
    try {
      const raw = localStorage.getItem(playgroundStorageKey(pageId));
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return null;
    }
  }

  function savePlaygroundOpts(pageId, apiName, paramsJson) {
    try {
      localStorage.setItem(playgroundStorageKey(pageId), JSON.stringify({
        api_name: apiName,
        paramsJson,
      }));
    } catch (e) { /* ignore */ }
  }

  function renderCustomPlaygroundPanel(api, panel) {
    const cfg = api.customPlayground || {};
    const ids = playgroundFieldIds(api.id);
    const saved = loadPlaygroundOpts(api.id);
    const defaultApi = (saved && saved.api_name) ? saved.api_name : (cfg.defaultApi || 'daily');
    const defaultParams = (saved && saved.paramsJson)
      ? saved.paramsJson
      : JSON.stringify(cfg.defaultParams || { limit: 5 }, null, 2);
    const samples = cfg.samples || [defaultApi];
    const datalist = samples.map((s) => `<option value="${escapeHtml(s)}">`).join('');
    return `<div class="section">
      <h3 class="section-title">在线试调</h3>
      <div class="playground credit-playground" data-live-type="custom-playground" data-playground-id="${escapeHtml(api.id)}">
        <div class="pg-row pg-row--wide">
          <label class="pg-label" for="${escapeHtml(ids.api)}">api_name</label>
          <input id="${escapeHtml(ids.api)}" class="pg-input pg-input--grow" type="text"
            list="${escapeHtml(ids.samples)}" value="${escapeHtml(defaultApi)}" autocomplete="off"
            placeholder="接口名">
          <datalist id="${escapeHtml(ids.samples)}">${datalist}</datalist>
        </div>
        <p class="hint" style="margin:4px 0 6px">params（JSON 对象）</p>
        <textarea id="${escapeHtml(ids.params)}" class="pg-textarea" rows="8" spellcheck="false">${escapeHtml(defaultParams)}</textarea>
        <p class="hint" style="margin:10px 0 4px">等价 curl（随上方自动更新；授权码取自左侧）</p>
        <pre class="credit-curl-preview" id="${escapeHtml(ids.curl)}"></pre>
        <div class="credit-pg-actions">
          <button type="button" class="pg-submit" data-live-run="custom-playground">
            ${escapeHtml(panel.buttonLabel || '发起调用')}
          </button>
          <button type="button" class="pg-secondary" id="${escapeHtml(ids.copy)}">复制 curl</button>
        </div>
        <div class="live-query-result hidden" data-live-result></div>
      </div>
    </div>`;
  }

  function refreshPlaygroundCurl(pageId) {
    const ids = playgroundFieldIds(pageId);
    const pre = document.getElementById(ids.curl);
    if (!pre) return;
    const cfgApi = apiById(pageId);
    const fallbackApi = (cfgApi && cfgApi.customPlayground && cfgApi.customPlayground.defaultApi) || 'daily';
    const apiName = (document.getElementById(ids.api)?.value || '').trim() || fallbackApi;
    let params = {};
    try {
      const raw = document.getElementById(ids.params)?.value?.trim();
      if (raw) params = JSON.parse(raw);
    } catch (e) {
      pre.textContent = 'params JSON 无效，修正后可生成 curl';
      return;
    }
    const token = getToken() || 'your_token';
    const base = publicQueryBase() || trialBase() || '${PUBLIC_BASE}';
    const body = { api_name: apiName, auth_code: token, params };
    const payload = JSON.stringify(body, null, 2);
    pre.textContent = `curl -s -X POST ${withBase(base)}/api \\\n  -H 'Content-Type: application/json' \\\n  -d '${payload.replace(/'/g, "'\\''")}'`;
  }

  function bindPlaygroundInputs(pageId) {
    const ids = playgroundFieldIds(pageId);
    const apiInp = document.getElementById(ids.api);
    const paramsInp = document.getElementById(ids.params);
    if (!apiInp || !paramsInp) return;
    const refresh = () => refreshPlaygroundCurl(pageId);
    apiInp.addEventListener('input', refresh);
    paramsInp.addEventListener('input', refresh);
    const copyBtn = document.getElementById(ids.copy);
    if (copyBtn) {
      copyBtn.onclick = () => {
        const t = document.getElementById(ids.curl)?.textContent || '';
        if (!t || t.startsWith('params JSON')) return;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(t).then(() => {
            copyBtn.textContent = '已复制';
            setTimeout(() => { copyBtn.textContent = '复制 curl'; }, 1400);
          });
        }
      };
    }
    refresh();
  }

  function isUserValidityPage(api) {
    return api && (api.id === 'user' || api.apiName === 'user');
  }

  /** 有效期与权限：只用左侧授权码，单个运行按钮。 */
  function renderUserValidityRun(api) {
    const label = (api.liveQueryPanel && api.liveQueryPanel.buttonLabel) || '查询有效期与权限';
    return `<div class="section user-validity-run">
      <button type="button" class="pg-submit" data-live-run="user">${escapeHtml(label)}</button>
      <div class="live-query-result hidden" data-live-result></div>
    </div>`;
  }

  function renderLivePanel(api) {
    const panel = api.liveQueryPanel;
    if (!panel) return '';
    if (panel.type === 'custom-playground') return renderCustomPlaygroundPanel(api, panel);
    const isUserQuery = panel.type === 'user' || panel.type === 'key-info';
    return `<div class="section">
      <h3 class="section-title">在线试调</h3>
      <div class="playground" data-live-type="${escapeHtml(panel.type)}">
        ${isUserQuery ? '' : `
        <div class="pg-row">
          <label class="pg-label" for="pg-limit">limit</label>
          <input id="pg-limit" class="pg-input" type="number" min="1" max="500" value="5">
        </div>`}
        <button type="button" class="pg-submit" data-live-run="${escapeHtml(panel.type)}">
          ${escapeHtml(panel.buttonLabel || '发起调用')}
        </button>
        <div class="live-query-result hidden" data-live-result></div>
      </div>
    </div>`;
  }

  /** 接口总览：统计卡 + 分组表 + 可点的接口清单。 */
  function renderOverview(summary) {
    const bySource = summary.bySource || {};
    const bySourceGroup = summary.bySourceGroup || {};
    const sourceLabel = { credit: '积分接口', solo: '独立权限接口', mini: '独立权限接口' };
    const nCredit = bySource.credit != null ? bySource.credit : bySource.tinyshare;
    const nMini = bySource.solo != null ? bySource.solo : (bySource.mini != null ? bySource.mini : bySource.minishare);
    const parts = [];

    const catalogCredit = summary.catalogCredit != null ? summary.catalogCredit : nCredit;
    const creditDocCount = summary.creditDocCount != null ? summary.creditDocCount : catalogCredit;
    const tsqCreditCount = summary.tsqCreditDocCount != null ? summary.tsqCreditDocCount : creditDocCount;
    const creditLabel = String(creditDocCount || 0);
    const creditGroups = summary.creditNavGroups || null;
    const creditSections = summary.creditNavSections || [];

    parts.push(`<div class="section">
      <div class="ov-stats">
        <div class="ov-stat"><b>${creditDocCount}</b><span>积分文档页</span></div>
        <div class="ov-stat"><b>${nMini || 0}</b><span>独立权限接口</span></div>
      </div>
    </div>`);

    if (creditGroups && Object.keys(creditGroups).length) {
      const groupRows = [
        ['接口总数', tsqCreditCount],
        ...Object.entries(creditGroups),
      ];
      parts.push(`<div class="section">
        <h3 class="section-title">积分接口 · 分类概况</h3>
        <p class="hint">与左侧「积分接口」菜单分类一致；可逐接口查看请求参数与 HTTP / HTTPS / Python 调用示例。</p>
        <div class="overview-summary">${groupRows.map(([label, val]) =>
          `<div class="overview-summary-item"><span>${escapeHtml(String(label))}</span><b>${escapeHtml(String(val))}</b></div>`,
        ).join('')}</div>
      </div>`);
    }

    if (creditSections.length) {
      const creditTotal = creditSections.reduce((n, s) => n + (s.count || 0), 0);
      parts.push(`<div class="section">
        <h3 class="section-title">积分接口（${creditTotal}）</h3>
        <p class="hint">分组与左侧「积分接口」菜单一致；每页含请求参数与 HTTP / HTTPS / Python 示例（不展示返回字段）。</p>
        <table class="params-table">
          <thead><tr><th>分组</th><th>接口数</th><th>接口</th></tr></thead>
          <tbody>${creditSections.map((sec) => `<tr>
              <td>${escapeHtml(sec.title)}</td>
              <td>${sec.count || (sec.apis || []).length}</td>
              <td class="ov-api-list">${(sec.apis || []).map((a) =>
                `<a href="#${escapeHtml(a.id)}" title="${escapeHtml(a.name || '')}"><code>${escapeHtml(a.code || a.id)}</code></a>`,
              ).join(' ')}</td>
            </tr>`).join('')}</tbody>
        </table>
      </div>`);
    } else {
      const samples = summary.creditDocSamples || [];
      parts.push(`<div class="section">
        <h3 class="section-title">积分接口（${creditLabel}）</h3>
        <p class="hint">左侧「积分接口」菜单查看各接口文档。</p>
        <p class="ov-api-list">${samples.map((a) =>
          `<a href="#${escapeHtml(a.id)}" title="${escapeHtml(a.title || '')}"><code>${escapeHtml(a.id)}</code></a>`,
        ).join(' ')}</p>
      </div>`);
    }

    const navSections = summary.miniNavSections || [];
    if (navSections.length) {
      const total = navSections.reduce((n, s) => n + (s.count || 0), 0);
      parts.push(`<div class="section">
        <h3 class="section-title">${escapeHtml(sourceLabel.mini)}（${total}）</h3>
        <p class="hint">分组与左侧「独立权限接口」菜单一致。「基础列表」内接口<strong>无需单独开通</strong>独立权限；有效期查询请用顶部「有效期与权限查询」（#user）。</p>
        <table class="params-table">
          <thead><tr><th>分组</th><th>接口数</th><th>接口</th></tr></thead>
          <tbody>${navSections.map((sec) => `<tr>
              <td>${escapeHtml(sec.title)}</td>
              <td>${sec.count || (sec.apis || []).length}</td>
              <td class="ov-api-list">${(sec.apis || []).map((a) =>
                `<a href="#${escapeHtml(a.id)}" title="${escapeHtml(a.name || '')}"><code>${escapeHtml(a.code || a.id)}</code></a>`,
              ).join(' ')}</td>
            </tr>`).join('')}</tbody>
        </table>
      </div>`);
    } else {
      const groups = bySourceGroup.mini || {};
      const keys = Object.keys(groups);
      if (keys.length) {
        const total = keys.reduce((n, k) => n + groups[k], 0);
        parts.push(`<div class="section">
          <h3 class="section-title">${escapeHtml(sourceLabel.mini)}（${total}）</h3>
          <table class="params-table">
            <thead><tr><th>分组</th><th>接口数</th><th>接口</th></tr></thead>
            <tbody>${keys.sort((a, b) => groups[b] - groups[a]).map(g => {
              const items = API_CONFIG
                .filter(a => a.source === 'solo' && a.meta && a.meta.group === g)
                .sort((a, b) => String(a.subtitle).localeCompare(String(b.subtitle)));
              return `<tr>
                <td>${escapeHtml(g)}</td>
                <td>${groups[g]}</td>
                <td class="ov-api-list">${items.map(a =>
                  `<a href="#${escapeHtml(a.id)}"><code>${escapeHtml(String(a.subtitle || '').replace(/^mini_/, ''))}</code></a>`,
                ).join(' ')}</td>
              </tr>`;
            }).join('')}</tbody>
          </table>
        </div>`);
      }
    }
    return parts.join('');
  }

  function renderTabGroup(items) {
    if (!items || !items.length) return '';
    if (items.length === 1) return items[0].html;
    return `<div class="example-tabs" data-example-tabs>
      <div class="example-tabs-bar" role="tablist">
        ${items.map((it, i) => `<button type="button" class="example-tab${i === 0 ? ' is-active' : ''}" role="tab" data-tab="${escapeHtml(it.id)}" aria-selected="${i === 0 ? 'true' : 'false'}">${escapeHtml(it.label)}</button>`).join('')}
      </div>
      ${items.map((it, i) => `<div class="example-tab-panel${i === 0 ? ' is-active' : ''}" role="tabpanel" data-panel="${escapeHtml(it.id)}">${it.html}</div>`).join('')}
    </div>`;
  }

  function renderExampleCodeTabs(opts) {
    const items = [];
    if (opts.httpHtml) {
      items.push({ id: 'http', label: 'HTTP', html: opts.httpHtml });
      items.push({
        id: 'https',
        label: 'HTTPS',
        html: opts.httpsHtml != null ? opts.httpsHtml : renderHttpsCallTab(opts.httpForHttps || ''),
      });
    }
    if (opts.python) items.push({ id: 'python', label: 'Python', html: renderCodeBlock(opts.python) });
    return renderTabGroup(items);
  }

  function renderCallExamplesForApi(api, options) {
    const opts = options || {};
    const python = opts.python != null ? opts.python : (api.codePy || api.code || '');
    const httpEx = opts.http != null ? opts.http : (api.httpCode || api.codeHttp || '');
    const apiRef = opts.apiRef || api;
    const apiId = opts.apiIdOverride || api.id || api.apiName;
    const staticHttp = opts.staticHttp != null ? opts.staticHttp : isUserValidityPage(api);
    const usePlayground = !staticHttp && httpEx && (opts.playground != null
      ? opts.playground
      : apiRef.source === 'solo' || apiRef.source === 'credit');
    let httpHtml = '';
    if (httpEx) {
      httpHtml = usePlayground
        ? renderHttpPlaygroundInner(apiRef, httpEx, apiId)
        : renderCodeBlock(httpEx);
    }
    return renderExampleCodeTabs({ python, httpHtml, httpForHttps: httpEx });
  }

  function renderGuideSections(sections) {
    const parts = [];
    for (const sec of sections || []) {
      parts.push(`<div class="section"><h3 class="section-title">${escapeHtml(sec.title)}</h3>`);
      for (const p of sec.paragraphs || []) {
        parts.push(`<p>${inline(p)}</p>`);
      }
      if (sec.table) {
        parts.push(`<table class="params-table">
          <thead><tr>${sec.table.headers.map(h => `<th>${h}</th>`).join('')}</tr></thead>
          <tbody>${sec.table.rows.map(r => `<tr>${r.map(c => `<td>${inline(c)}</td>`).join('')}</tr>`).join('')}</tbody>
        </table>`);
      }
      for (const p of sec.paragraphs2 || []) {
        parts.push(`<p>${inline(p)}</p>`);
      }
      if (sec.code && !sec.codePy && !sec.codeHttp) parts.push(renderCodeBlock(sec.code));
      if (sec.codePy || sec.codeHttp) {
        const tabHtml = renderExampleCodeTabs({
          python: sec.codePy || '',
          httpHtml: sec.codeHttp ? renderCodeBlock(sec.codeHttp) : '',
          httpForHttps: sec.codeHttp || '',
        });
        if (tabHtml) parts.push(tabHtml);
      }
      if (sec.link) {
        const target = apiById(sec.link.id);
        if (target) {
          parts.push(`<p><a href="#${escapeHtml(target.id)}" class="welcome-quick-link">${escapeHtml(sec.link.text)}</a></p>`);
        }
      }
      parts.push('</div>');
    }
    return parts.join('');
  }

  function renderGuide(api) {
    const parts = [`<h2>${escapeHtml(api.title)}</h2>`];
    if (api.description) parts.push(`<p class="api-desc">${withBase(api.description)}</p>`);

    if (api.overviewSummary) parts.push(renderOverview(api.overviewSummary));

    if (api.guideTabs && api.guideTabs.length) {
      const tabs = api.guideTabs.map((t, i) => ({
        id: t.id,
        label: t.label,
        html: renderGuideSections(t.sections),
      }));
      parts.push(`<div class="guide-tabs-wrap">${renderTabGroup(tabs)}</div>`);
    } else {
      parts.push(renderGuideSections(api.sections));
    }
    if (api.liveQueryPanel) parts.push(renderLivePanel(api));
    return parts.join('');
  }

  /** 行内富文本：支持 `code`、**粗体**、<code> 与 <strong> 原样保留、<a> 原样保留。 */
  function inline(s) {
    let out = withBase(s);
    // 已经是 HTML 片段的（含尖括号）原样输出，只做最小清理之外的替换。
    out = out.replace(/`([^`]+)`/g, '<code>$1</code>');
    out = out.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
    // 转义未被标签包裹的裸尖括号（保守做法：只处理明显的 < 非标签情况）
    return out;
  }

  function personalizeExampleCode(code) {
    let text = withBase(code);
    const token = getToken();
    if (token) text = text.replace(/your_token/g, token);
    return text;
  }

  function renderCodeBlock(code) {
    const display = personalizeExampleCode(code);
    return `<div class="code-block">
      <button type="button" class="code-copy-btn" title="复制" aria-label="复制">复制</button>
      <pre><code>${escapeHtml(display)}</code></pre>
    </div>`;
  }

  const EXAMPLE_PARAM_KEYS = new Set([
    'ts_code', 'trade_date', 'cal_date', 'date', 'start_date', 'end_date',
    'ann_date', 'month', 'period', 'limit', 'offset', 'exchange',
    'trade_time', 'freq', 'src', 'keyword', 'fields',
    'name', 'market', 'list_status', 'is_hs',
  ]);

  function defaultExampleParams(api) {
    return Object.assign({ limit: 5 }, api.exampleParams || {});
  }

  function paramKeysForExample(api) {
    const keys = new Set(Object.keys(defaultExampleParams(api)));
    (api.params || []).forEach((p) => {
      if (p && EXAMPLE_PARAM_KEYS.has(p.name)) keys.add(p.name);
    });
    const order = ['ts_code', 'trade_date', 'cal_date', 'date', 'start_date', 'end_date', 'limit', 'offset'];
    const sorted = [...keys].sort((a, b) => {
      const ia = order.indexOf(a);
      const ib = order.indexOf(b);
      if (ia === -1 && ib === -1) return a.localeCompare(b);
      if (ia === -1) return 1;
      if (ib === -1) return -1;
      return ia - ib;
    });
    return sorted;
  }

  function withDefaultLivePanel(api) {
    if (!api) return api;
    if (api.liveQueryPanel) return api;
    const isAccountApi = api.meta && api.meta.account === '是';
    const hasHttpTrial = !!(api.httpCode || api.codeHttp);
    // 独立权限文档页用 HTTP curl 试调即可，不再注入顶部「在线试调」。
    if (api.source === 'solo' && !isAccountApi && !hasHttpTrial) {
      return Object.assign({}, api, { liveQueryPanel: { type: 'trial', buttonLabel: '发起调用' } });
    }
    return api;
  }

  /** 顶部「在线试调」：独立权限且已有 HTTP 试调时不展示。 */
  function shouldShowTopLivePanel(api, liveApi, httpEx) {
    if (!liveApi || !liveApi.liveQueryPanel || api.runOnlyPanel) return false;
    if (isUserValidityPage(api)) return false;
    if (api.source === 'solo' && httpEx) return false;
    return true;
  }

  function renderHttpPlaygroundInner(api, httpCode, apiIdOverride) {
    if (!httpCode) return '';
    const id = apiIdOverride || api.id || api.apiName;
    const initial = escapeHtml(curlEditorInitialText(httpCode));
    return `<div class="http-example-playground" data-example-api="${escapeHtml(id)}">
      <p class="hint" style="margin:0 0 8px">在下方 curl 的 <code>params</code> 中直接增删改参数；发起调用时使用左侧授权码覆盖请求体中的 <code>auth_code</code>。</p>
      <textarea class="pg-textarea http-curl-editor" rows="10" spellcheck="false">${initial}</textarea>
      <div class="credit-pg-actions">
        <button type="button" class="example-run-btn pg-submit">发起调用</button>
        <button type="button" class="pg-secondary http-curl-copy-btn">复制 curl</button>
      </div>
      <div class="live-query-result hidden" data-example-result></div>
    </div>`;
  }

  function renderApi(api) {
    if (api.guideOnly) return renderGuide(api);

    if (api.codePy || api.codeHttp || (api.httpCode && api.source === 'solo')) {
      const liveApi = withDefaultLivePanel(api);
      const httpEx = api.httpCode || api.codeHttp || '';
      const parts = [];
      parts.push(`<h2>${escapeHtml(api.title)}</h2>`);
      parts.push(renderApiKeyHeader(api));
      if (api.description) parts.push(`<p class="api-desc">${escapeHtml(api.description)}</p>`);
      if (isUserValidityPage(api)) {
        parts.push(renderUserValidityRun(api));
        parts.push(`<div class="section">
          <h3 class="section-title">调用示例</h3>
          ${renderCallExamplesForApi(api, { staticHttp: true })}
          <p class="hint">授权码填在页面左上角；请求体只需 <code>api_name</code> 与 <code>auth_code</code>，无需 <code>params</code>。</p>
        </div>`);
      } else {
        if (shouldShowTopLivePanel(api, liveApi, httpEx)) parts.push(renderLivePanel(liveApi));
        if (api.params && api.params.length) parts.push(renderParamTable(api.params));
        if (api.runOnlyPanel) {
          parts.push(renderUserValidityRun(liveApi));
          parts.push(`<div class="section">
          <h3 class="section-title">调用示例</h3>
          ${renderCallExamplesForApi(api, { staticHttp: true })}
        </div>`);
        } else {
          parts.push(`<div class="section">
        <h3 class="section-title">调用示例</h3>
        ${renderCallExamplesForApi(api)}
      </div>`);
        }
      }
      if (api.returnExample) {
        parts.push(`<div class="section"><h3 class="section-title">返回示例</h3>${renderCodeBlock(withBase(api.returnExample))}</div>`);
      }
      parts.push(renderReturnFieldsTable(api.returnFields));
      for (const sec of api.sections || []) {
        parts.push(`<div class="section"><h3 class="section-title">${escapeHtml(sec.title)}</h3>`);
        for (const p of sec.paragraphs || []) parts.push(`<p>${inline(p)}</p>`);
        parts.push('</div>');
      }
      return parts.join('');
    }

    const parts = [];
    parts.push(`<h2>${escapeHtml(api.title)}</h2>`);
    parts.push(renderApiKeyHeader(api));
    parts.push(renderSourceRibbon(api));
    parts.push(`<p class="api-desc">${escapeHtml(api.description || '')}</p>`);

    parts.push(renderMetaTable(api));
    const httpEx = api.httpCode || '';
    const liveApi = withDefaultLivePanel(api);
    if (shouldShowTopLivePanel(api, liveApi, httpEx)) parts.push(renderLivePanel(liveApi));
    if (api.docVariants && api.docVariants.length > 1) {
      const v0 = api.docVariants[0];
      parts.push(`<div class="section doc-variant">
        <h3 class="section-title">${escapeHtml(v0.label)} <code>${escapeHtml(v0.apiName)}</code></h3>
        ${renderParamTable(api.params)}
        ${renderCallExamplesForApi(api)}
      </div>`);
    } else {
      parts.push(renderParamTable(api.params));
      if (api.hideCallExamples) {
        const ref = api.callExampleRef || 'daily';
        parts.push(`<div class="section">
          <h3 class="section-title">调用示例</h3>
          <p class="hint">本页省略完整示例。请先查看 <a href="#${escapeHtml(ref)}"><code>${escapeHtml(ref)}</code></a> 或「快速开始」，再将 <code>api_name</code> 换为 <code>${escapeHtml(displayApiName(api))}</code>。仍可使用下方「在线试调」。</p>
        </div>`);
      } else {
        parts.push(`<div class="section">
          <h3 class="section-title">调用示例</h3>
          ${renderCallExamplesForApi(api)}
        </div>`);
      }
    }

    if (api.docVariants && api.docVariants.length > 1) {
      for (let vi = 1; vi < api.docVariants.length; vi++) {
        const v = api.docVariants[vi];
        parts.push(`<div class="section doc-variant">
          <h3 class="section-title">${escapeHtml(v.label)} <code>${escapeHtml(v.apiName)}</code></h3>
          <p class="hint">试调或 HTTP 调用时将 <code>api_name</code> 设为 <code>${escapeHtml(v.apiName)}</code>。</p>
          ${renderParamTable(v.params)}
          ${renderCallExamplesForApi(
            { code: v.code, httpCode: v.httpCode, codePy: v.code, source: api.source },
            {
              apiRef: { id: v.apiName, apiName: v.apiName, tokenKey: api.tokenKey, endpoint: api.endpoint, source: api.source, exampleParams: v.exampleParams || api.exampleParams },
              apiIdOverride: v.apiName,
            },
          )}
        </div>`);
      }
    }

    // 手工维护页（有效期查询等）会带 returnExample / returnFields / sections。
    if (api.returnExample) {
      parts.push(`<div class="section">
        <h3 class="section-title">返回示例</h3>
        ${renderCodeBlock(withBase(api.returnExample))}
      </div>`);
    }
    if (!api.hideReturnFields) {
      parts.push(renderReturnFieldsTable(api.returnFields));
    }
    for (const sec of api.sections || []) {
      parts.push(`<div class="section"><h3 class="section-title">${escapeHtml(sec.title)}</h3>`);
      for (const p of sec.paragraphs || []) parts.push(`<p>${inline(p)}</p>`);
      if (sec.table) {
        parts.push(`<table class="params-table">
          <thead><tr>${sec.table.headers.map(h => `<th>${h}</th>`).join('')}</tr></thead>
          <tbody>${sec.table.rows.map(r => `<tr>${r.map(c => `<td>${inline(c)}</td>`).join('')}</tr>`).join('')}</tbody>
        </table>`);
      }
      for (const p of sec.paragraphs2 || []) parts.push(`<p>${inline(p)}</p>`);
      parts.push('</div>');
    }

    if (!api.hideReturnFields) {
      parts.push(`<div class="section">
      <h3 class="section-title">返回结构</h3>
      <p class="hint">成功时 <code>code</code> 为 0，数据在 <code>data.fields</code> 与 <code>data.items</code> 中。</p>
    </div>`);
    }

    return parts.join('');
  }

  /* ------------------------------------------------------------ 试调逻辑 */

  const TRIAL_UI_PREVIEW_ROWS = 5;

  function renderJson(obj) {
    let text = 'null';
    try {
      text = JSON.stringify(obj, null, 2);
      if (text == null) text = 'null';
    } catch (e) {
      text = String(obj);
    }
    return `<pre class="live-json">${escapeHtml(text)}</pre>`;
  }

  /** 试调结果在页面里固定最多展示 5 行（与请求 params.limit 无关）。 */
  function trialUiPreviewCap(_params, data) {
    const n = (data && data.items ? data.items : []).length;
    return Math.min(n, TRIAL_UI_PREVIEW_ROWS);
  }

  const SINGLE_DATE_PARAM_KEYS = new Set(['trade_date', 'cal_date', 'date', 'ann_date']);

  /** 最近一个工作日（不含当天，跳过周末），格式 YYYYMMDD。 */
  function lastHistoricalWeekdayYmd(ref) {
    const base = ref instanceof Date ? ref : new Date();
    const d = new Date(base.getFullYear(), base.getMonth(), base.getDate());
    d.setDate(d.getDate() - 1);
    while (d.getDay() === 0 || d.getDay() === 6) {
      d.setDate(d.getDate() - 1);
    }
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const dd = String(d.getDate()).padStart(2, '0');
    return `${y}${m}${dd}`;
  }

  function rebuildHttpCurlBody(body, originalCurl) {
    const urlMatch = String(originalCurl || '').match(/curl\s+\S+\s+-X\s+POST\s+"([^"]+)"/);
    const url = urlMatch ? urlMatch[1] : `${withBase('${PUBLIC_BASE}')}/api`;
    const payload = JSON.stringify(body, null, 2);
    const lines = payload.split('\n').map((line, i) => (i === 0 ? line : `    ${line}`)).join('\n');
    return `curl -s -X POST "${url}" \\\n  -H 'Content-Type: application/json' \\\n  -d '${lines}'`;
  }

  function patchSingleDatesInCurlBody(body) {
    if (!body || !body.params || typeof body.params !== 'object') return body;
    const ymd = lastHistoricalWeekdayYmd();
    let changed = false;
    const params = { ...body.params };
    for (const k of Object.keys(params)) {
      if (SINGLE_DATE_PARAM_KEYS.has(k) && typeof params[k] === 'string' && /^\d{8}$/.test(params[k])) {
        if (params[k] !== ymd) {
          params[k] = ymd;
          changed = true;
        }
      }
    }
    if (!changed) return body;
    return { ...body, params };
  }

  function curlEditorInitialText(httpCode) {
    let text = withBase(httpCode);
    const token = getToken();
    if (token) {
      text = text.replace(/"auth_code"\s*:\s*"[^"]*"/, `"auth_code": "${token.replace(/\\/g, '\\\\').replace(/"/g, '\\"')}"`);
      text = text.replace(/\byour_token\b/g, token);
    }
    try {
      const body = parseCurlJsonBody(text);
      const next = patchSingleDatesInCurlBody(body);
      if (next !== body) text = rebuildHttpCurlBody(next, text);
    } catch (e) { /* 保留生成器原文 */ }
    return text;
  }

  /** 从文档里的 curl 文本解析 -d 后的 JSON 请求体。 */
  function parseCurlJsonBody(curlText) {
    const raw = String(curlText || '');
    let jsonStr = null;
    const m1 = raw.match(/-d\s+'\s*(\{[\s\S]*?\})\s*'/);
    if (m1) jsonStr = m1[1];
    if (!jsonStr) {
      const m2 = raw.match(/-d\s+"\s*(\{[\s\S]*?\})\s*"/);
      if (m2) jsonStr = m2[1];
    }
    if (!jsonStr) {
      const m3 = raw.match(/-d\s+(\{[\s\S]*\})\s*(?:\\)?$/m);
      if (m3) jsonStr = m3[1];
    }
    if (!jsonStr) throw new Error('未找到 -d 后的 JSON 请求体');
    return JSON.parse(jsonStr);
  }

  function bindHttpCurlPlayground(pg, fallbackApi) {
    const ta = pg.querySelector('.http-curl-editor');
    const btn = pg.querySelector('.example-run-btn');
    const copyBtn = pg.querySelector('.http-curl-copy-btn');
    const resultEl = pg.querySelector('[data-example-result]');
    const apiId = pg.dataset.exampleApi;
    const targetApi = apiById(apiId) || fallbackApi;
    if (!ta || !btn || !resultEl || !targetApi) return;
    const httpCode = targetApi.httpCode || targetApi.codeHttp || '';
    if (httpCode && !ta.value.trim()) ta.value = curlEditorInitialText(httpCode);

    btn.onclick = () => {
      try {
        const parsed = parseCurlJsonBody(ta.value);
        runTrial(resultEl, targetApi, { fromCurl: true, curlBody: parsed });
      } catch (e) {
        resultEl.className = 'live-query-result is-error';
        resultEl.classList.remove('hidden');
        resultEl.innerHTML = `curl 解析失败：${escapeHtml(e.message || String(e))}`;
      }
    };

    if (copyBtn) {
      copyBtn.onclick = () => {
        const t = ta.value;
        if (!t) return;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(t).then(() => {
            copyBtn.textContent = '已复制';
            setTimeout(() => { copyBtn.textContent = '复制 curl'; }, 1400);
          });
        }
      };
    }
  }

  function trialDataJsonPayload(data, maxRows) {
    const cap = maxRows || 5;
    const out = {
      fields: data.fields || [],
      items: (data.items || []).slice(0, cap),
    };
    if (data.has_more != null) out.has_more = data.has_more;
    if (data.count != null) out.count = data.count;
    return out;
  }

  function renderTrialDataFramePane(data, maxRows) {
    const cap = maxRows || 5;
    const fields = data.fields || [];
    const items = (data.items || []).slice(0, cap);
    if (!fields.length) {
      return '<p class="hint muted" style="margin:0">无表格字段（fields 为空），请查看 JSON。</p>';
    }
    return `<div class="live-data-wrap"><table class="params-table live-data-table">
      <thead><tr>${fields.map((f) => `<th><code>${escapeHtml(f)}</code></th>`).join('')}</tr></thead>
      <tbody>${items.length ? items.map((row) => `<tr>${row.map((c) =>
        `<td>${escapeHtml(c == null ? '' : String(c))}</td>`,
      ).join('')}</tr>`).join('') : `<tr><td colspan="${fields.length}" class="muted">（无数据行）</td></tr>`}
      </tbody></table></div>`;
  }

  /** 试调成功：DataFrame 表格与 JSON 可切换。 */
  function renderTrialResultView(data, maxRows) {
    const cap = maxRows || 5;
    const total = data.count != null ? data.count : (data.items || []).length;
    const preview = Math.min((data.items || []).length, cap);
    const hasFields = (data.fields || []).length > 0;
    const defaultMode = hasFields ? 'df' : 'json';
    const previewNote = total > preview ? `（试调区展示前 ${preview} 行，共 ${total} 行）` : '';
    return `<div class="live-result-head">
        <div class="token-expiry-title">返回 ${total} 行${previewNote}</div>
        <div class="live-result-toggle" role="tablist" aria-label="结果展示方式">
          <button type="button" class="live-result-tab${defaultMode === 'df' ? ' is-active' : ''}" data-result-view="df">DataFrame</button>
          <button type="button" class="live-result-tab${defaultMode === 'json' ? ' is-active' : ''}" data-result-view="json">JSON</button>
        </div>
      </div>
      <div class="live-result-pane${defaultMode !== 'df' ? ' is-collapsed' : ''}" data-result-pane="df">${renderTrialDataFramePane(data, cap)}</div>
      <div class="live-result-pane${defaultMode !== 'json' ? ' is-collapsed' : ''}" data-result-pane="json">${renderJson(trialDataJsonPayload(data, cap))}</div>`;
  }

  function bindTrialResultViewToggle(container) {
    if (!container) return;
    const bar = container.querySelector('.live-result-toggle');
    if (!bar || bar.dataset.bound) return;
    bar.dataset.bound = '1';
    bar.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-result-view]');
      if (!btn || !bar.contains(btn)) return;
      const mode = btn.dataset.resultView;
      bar.querySelectorAll('.live-result-tab').forEach((b) => {
        b.classList.toggle('is-active', b === btn);
      });
      container.querySelectorAll('[data-result-pane]').forEach((pane) => {
        pane.classList.toggle('is-collapsed', pane.dataset.resultPane !== mode);
      });
    });
  }

  function formatApiErrorMessage(status, body, isJson, raw) {
    const parts = [`HTTP ${status}`];
    if (isJson && body && typeof body === 'object') {
      const msg = body.msg != null && String(body.msg).trim() ? sanitizeUserFacingText(body.msg) : '';
      if (msg) parts.push(msg);
      else if (body.code != null && body.code !== 0) parts.push(`code=${body.code}`);
      if (body.request_id) parts.push(`request_id=${body.request_id}`);
    } else if (raw) {
      const t = sanitizeUserFacingText(raw.trim().replace(/\s+/g, ' ').slice(0, 240));
      if (t && !t.startsWith('<!')) parts.push(t);
    }
    return parts.join(' · ');
  }

  function shouldShowProxyMisconfigHint(status, isJson, body) {
    if (status === 403 && isJson && body && (body.msg || body.code != null)) return false;
    if (status === 401 && isJson && body && body.msg) return false;
    return !isJson;
  }

  async function readHttpResponse(res) {
    const raw = await res.text();
    const ct = (res.headers.get('content-type') || '').toLowerCase();
    const trimmed = raw.trimStart();
    const looksHtml = trimmed.startsWith('<!') || trimmed.startsWith('<html');
    if (looksHtml || (ct && !ct.includes('json'))) {
      return { raw, body: null, isJson: false };
    }
    try {
      return { raw, body: JSON.parse(raw), isJson: true };
    } catch (e) {
      return { raw, body: null, isJson: false };
    }
  }

  /**
   * 将 fetch 响应解析为 JSON；若 body 是 HTML（常见：静态托管把 /api 回退成 index.html），
   * 返回明确错误，避免误报「HTTP 200」却无结构。
   */
  async function parseJSONResponse(res) {
    const raw = await res.text();
    const ct = (res.headers.get('content-type') || '').toLowerCase();
    const trimmed = raw.trimStart();
    const looksHtml = trimmed.startsWith('<!') || trimmed.startsWith('<html');
    if (looksHtml || (ct && !ct.includes('json'))) {
      const err = new Error('服务暂时无法返回数据，请稍后重试');
      err._htmlSnippet = raw.slice(0, 120);
      throw err;
    }
    let body;
    try {
      body = JSON.parse(raw);
    } catch (e) {
      const err = new Error('响应不是合法 JSON');
      err.cause = e;
      throw err;
    }
    return body;
  }

  function apiMisconfigHint(extra) {
    const baseHint = '在线试调暂时不可用，请稍后重试，或改用页面中的 SDK / HTTP 示例。';
    return `<p class="hint">${baseHint}${extra ? ' ' + extra : ''}</p>`;
  }

  function numField(obj, ...keys) {
    if (obj == null) return 0;
    for (const key of keys) {
      if (obj[key] == null || obj[key] === '') continue;
      const n = Number(obj[key]);
      if (Number.isFinite(n)) return n;
    }
    return 0;
  }

  /** 将 user 接口返回的一行转成授权信息卡片字段。 */
  function infoFromUserPayload(data) {
    const fields = data.fields || [];
    const row = (data.items && data.items[0]) || null;
    if (!row) return null;
    const obj = {};
    if (Array.isArray(row)) {
      fields.forEach((f, i) => { obj[f] = row[i]; });
    } else if (typeof row === 'object') {
      Object.assign(obj, row);
    }
    const code = String(obj.auth_code || obj.code || '');
    const masked = code.length > 12 ? `${code.slice(0, 6)}…${code.slice(-4)}` : code;
    // 兼容两套字段：新版 auth_code/expires_at/activated_at；旧版 code/limitDate/addDate。
    const expiresRaw = obj.expires_at || obj.limitDate || '';
    const activatedRaw = obj.activated_at || obj.addDate || '';
    let remainDays = null;
    let inactive = !expiresRaw;
    if (expiresRaw) {
      const d = Math.floor((new Date(expiresRaw).getTime() - Date.now()) / 86400000);
      remainDays = d;
      inactive = false;
    }
    // 只有明确 active=false 时才算不可用；字段缺失按「未知」处理，不误报未激活。
    const active = obj.active === true || obj.active === 'true';
    let status = obj.status || '';
    if (!status) {
      if (active) status = '有效';
      else if (remainDays != null && remainDays < 0) status = '已过期';
      else if (remainDays != null) status = '有效'; // 有到期日且未过期，视为有效
      else status = '未知';
    }
    const period = obj.validity_period || '';
    const periodLabel = {
      '1d': '1 天', '1w': '1 周', '1m': '1 个月', '3m': '3 个月', '6m': '6 个月', '12m': '12 个月',
    }[period] || (period || '-');
    return {
      auth_code: code,
      masked_key: masked,
      active,
      status,
      credit_tier: obj.credit_tier,
      validity_period: period,
      validity_label: periodLabel,
      activated_at: activatedRaw,
      expires_at: expiresRaw,
      remain_days: remainDays,
      today_solo: numField(obj, 'today_solo', 'today_minishare'),
      total_solo: numField(obj, 'total_solo', 'total_minishare'),
      day_call_max: obj.day_call_max != null ? Number(obj.day_call_max) : null,
      sources: obj.sources || [],
      apis: normalizeUserApis(obj.apis, {
        activated_at: activatedRaw,
        expires_at: expiresRaw,
      }),
      permissions: Array.isArray(obj.permissions) ? obj.permissions : [],
      isFullGrant: (Array.isArray(obj.permissions) ? obj.permissions : []).some(p => String(p).includes('全独立权限')),
    };
  }

  function normalizeUserApis(raw, authCtx) {
    let list = raw;
    if (typeof list === 'string' && list.trim()) {
      try { list = JSON.parse(list); } catch { list = []; }
    }
    if (!Array.isArray(list)) return [];
    const keyExp = authCtx && authCtx.expires_at;
    const keyAct = authCtx && authCtx.activated_at;
    return list.map(a => {
      const followKey = !(a.validity_period || '').trim();
      const expiresAt = a.expires_at || (followKey && keyExp) || '';
      const activatedAt = a.activated_at || (followKey && keyAct) || '';
      const remain = expiresAt ? remainDaysFromExpires(expiresAt) : null;
      const expired = !!a.expired || (remain != null && remain < 0);
      return {
        api_key: a.api_key || '',
        title: a.title || '',
        allow: a.allow !== false,
        validity_period: a.validity_period || '',
        activated_at: activatedAt,
        expires_at: expiresAt,
        expired,
        remain_days: remain,
        day_call_max: a.day_call_max,
        used_today: a.used_today || 0,
      };
    });
  }

  /** 查询有效期与权限（独立权限 user 接口），渲染成卡片。 */
  async function runKeyInfo(container) {
    const token = getToken();
    if (!token) {
      container.className = 'live-query-result is-error';
      container.innerHTML = '请先在左侧填写授权码';
      return;
    }
    container.className = 'live-query-result is-loading';
    container.innerHTML = '正在查询…';
    try {
      const res = await fetch(userQueryUrl(), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          api_name: 'user',
          auth_code: token,
        }),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const body = await parseJSONResponse(res);
      if (body.code !== 0) throw new Error(sanitizeUserFacingText(body.msg || `业务错误 code=${body.code}`));
      const info = infoFromUserPayload(body.data || {});
      if (!info) throw new Error('返回结构异常');
      renderKeyInfoCard(container, info);
      const side = document.getElementById('token-info-result');
      if (side && side !== container) renderKeyInfoCard(side, info, { compact: true });
    } catch (e) {
      container.className = 'live-query-result is-error';
      const detail = e && e._htmlSnippet
        ? `<p class="hint muted">响应开头：<code>${escapeHtml(e._htmlSnippet.replace(/\s+/g, ' '))}</code>…</p>`
        : '';
      container.innerHTML = `查询失败：${escapeHtml(e.message || String(e))}
        ${apiMisconfigHint()}
        ${detail}`;
    }
  }

  function fmtTime(v) {
    if (!v) return '';
    const d = new Date(v);
    if (Number.isNaN(d.getTime())) return String(v);
    return d.toLocaleString('zh-CN', { hour12: false });
  }

  function creditTierText(tier) {
    if (tier == null || tier === '') return '-';
    const n = Number(tier);
    if (!n) return '无积分档（仅独立权限）';
    const band = n > 5000 ? '高档' : '标准档';
    return `${n} 积分（${band}）`;
  }

  function remainDaysFromExpires(expiresAt) {
    if (!expiresAt) return null;
    const d = Math.floor((new Date(expiresAt).getTime() - Date.now()) / 86400000);
    return Number.isNaN(d) ? null : d;
  }

  function fmtRemainDaysText(days, opts) {
    const inactive = opts && opts.inactive;
    const expired = opts && opts.expired;
    if (inactive) return '首次调用后';
    if (days == null) return '-';
    if (expired || days < 0) return `已过期 ${Math.abs(days)} 天`;
    if (days === 0) return '今日到期';
    return `${days} 天`;
  }

  function fmtPeriodCell(activatedAt, expiresAt, opts) {
    const inactive = opts && opts.inactive;
    const expired = opts && opts.expired;
    const open = activatedAt ? fmtTime(activatedAt) : '首次调用后';
    let close;
    if (expired) close = '已过期';
    else if (inactive && !expiresAt) close = '首次调用后';
    else if (expiresAt) close = fmtTime(expiresAt);
    else close = '同授权码';
    const closeHtml = expired ? '<span class="badge-expired">已过期</span>' : escapeHtml(close);
    return `<span class="period-line">${escapeHtml(open)}</span><span class="period-line">${closeHtml}</span>`;
  }

  function renderKeyInfoCard(container, info, opts) {
    const compact = opts && opts.compact;
    const inactive = !info.expires_at;
    const days = info.remain_days;
    const expired = !inactive && days != null && days < 0;
    const cls = expired ? 'is-expired' : (inactive ? 'is-warning' : (days != null && days <= 30 ? 'is-warning' : 'is-valid'));
    container.className = (container.id === 'token-info-result' ? 'token-expiry-result ' : 'live-query-result ') + cls;

    const rows = [
      ['授权码', info.masked_key || info.auth_code],
      ['状态', info.status + (info.active ? '' : '（不可用）')],
      ['积分档位', creditTierText(info.credit_tier)],
      ['可访问产品线', (info.sources || []).map(s => ({
        tinyshare: '积分接口', minishare: '独立权限', credit: '积分接口', solo: '独立权限',
      }[s] || s)).join('、') || '-'],
    ];
    if (!compact) {
      const periodHtml = fmtPeriodCell(info.activated_at, info.expires_at, { inactive, expired });
      const extra = [
        ['有效期', periodHtml, true],
      ];
      extra.splice(2, 0, ['独立今日', String(info.today_solo ?? 0)]);
      if (info.day_call_max != null && info.day_call_max > 0) {
        extra.splice(3, 0, ['Key 日限额', String(info.day_call_max)]);
      }
      rows.push(...extra);
    }

    let remain = '';
    if (inactive) {
      remain = '<div class="token-expiry-remain is-warning">首次调用数据接口后开始计时</div>';
    } else if (days != null) {
      const text = days < 0 ? `已过期 ${Math.abs(days)} 天` : days === 0 ? '今日到期' : `剩余 ${days} 天`;
      remain = `<div class="token-expiry-remain ${cls}">${escapeHtml(text)}</div>`;
    }

    const apis = info.apis || [];
    let apisHtml = '';
    if (compact) {
      apisHtml = apis.length
        ? `<p class="hint" style="margin-top:8px">独立今日 ${info.today_solo ?? 0} 次；独立权限 ${apis.length} 个。完整明细在本页下方。</p>`
        : `<p class="hint" style="margin-top:8px">独立今日 ${info.today_solo ?? 0} 次。</p>`;
    } else if (apis.length) {
      apisHtml = `<div class="token-expiry-title" style="margin-top:14px">独立权限（${apis.length}）</div>
        <div class="key-info-table-wrap">
        <table class="params-table key-info-table">
          <thead><tr><th>接口</th><th>状态</th><th>今日</th><th>有效期</th><th>剩余天数</th></tr></thead>
          <tbody>${apis.map(a => {
            const denied = a.allow === false;
            const state = denied ? '禁止' : (a.expired ? '已过期' : '可用');
            const keyText = sanitizeUserFacingText(String(a.api_key || ''));
            const inactive = !a.expires_at && !info.expires_at;
            const remainText = denied
              ? '-'
              : fmtRemainDaysText(a.remain_days, { inactive, expired: a.expired });
            const remainCls = (!denied && !inactive && a.remain_days != null && a.remain_days <= 30)
              ? ' remain-warn' : '';
            const periodOpts = { expired: a.expired, inactive: inactive && !a.expires_at };
            const used = a.used_today != null ? Number(a.used_today) : 0;
            const cap = a.day_call_max != null ? Number(a.day_call_max) : 0;
            let todayCell = String(used);
            if (cap > 0) todayCell = `${used} / ${cap}`;
            else if (cap === 0 && a.api_key === 'all' && info.day_call_max > 0) {
              todayCell = `${used} / ${info.day_call_max}`;
            }
            return `<tr class="${a.expired || denied ? 'row-expired' : ''}">
              <td><code>${escapeHtml(keyText)}</code>${a.title ? `<br><span class="hint">${escapeHtml(a.title)}</span>` : ''}</td>
              <td>${escapeHtml(state)}</td>
              <td class="num">${escapeHtml(todayCell)}</td>
              <td class="period-cell">${fmtPeriodCell(a.activated_at, a.expires_at, periodOpts)}</td>
              <td class="remain-cell${remainCls}">${escapeHtml(remainText)}</td>
            </tr>`;
          }).join('')}
          </tbody>
        </table>
        </div>`;
    } else {
      // 兜底：permissions 里有内容但 apis 为空时，不显示「未配置」。
      const perms = info.permissions || [];
      apisHtml = perms.length
        ? `<div class="token-expiry-title" style="margin-top:14px">独立权限</div>
           <p class="hint">${perms.map(escapeHtml).join('、')}</p>`
        : `<p class="hint" style="margin-top:10px">当前授权码未配置独立权限接口。</p>`;
    }

    container.innerHTML = `
      <div class="token-expiry-title">授权信息</div>
      ${rows.map((row) => {
        const [k, v, rawHtml] = row;
        return `<div class="token-expiry-row">
        <span class="token-expiry-label">${escapeHtml(k)}</span>
        <span class="token-expiry-value${rawHtml ? ' token-expiry-value--period' : ''}">${rawHtml ? v : escapeHtml(String(v))}</span>
      </div>`;
      }).join('')}
      ${remain}
      ${apisHtml}
    `;
  }

  async function runCustomPlayground(container, pageApi) {
    const token = getToken();
    if (!token) {
      container.className = 'live-query-result is-error';
      container.innerHTML = '请先在左侧填写授权码';
      return;
    }
    const pageId = pageApi && pageApi.id;
    const ids = playgroundFieldIds(pageId);
    const fallbackApi = (pageApi && pageApi.customPlayground && pageApi.customPlayground.defaultApi) || 'daily';
    const apiName = (document.getElementById(ids.api)?.value || '').trim();
    if (!apiName) {
      container.className = 'live-query-result is-error';
      container.innerHTML = '请填写 api_name';
      container.classList.remove('hidden');
      return;
    }
    const paramsRaw = document.getElementById(ids.params)?.value || '{}';
    let params;
    try {
      const t = paramsRaw.trim();
      params = t ? JSON.parse(t) : {};
      if (params == null || typeof params !== 'object' || Array.isArray(params)) {
        throw new Error('params 须为 JSON 对象');
      }
    } catch (e) {
      container.className = 'live-query-result is-error';
      container.innerHTML = `params 解析失败：${escapeHtml(e.message || String(e))}`;
      container.classList.remove('hidden');
      return;
    }
    savePlaygroundOpts(pageId, apiName, paramsRaw);
    const body = { api_name: apiName, auth_code: token, params };
    container.className = 'live-query-result is-loading';
    container.innerHTML = '正在请求…';
    container.classList.remove('hidden');
    const base = trialBase() || '';
    const url = shouldUseApiProxy() ? '/api' : `${base}/api`;
    try {
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(body),
      });
      const { raw, body: payload, isJson } = await readHttpResponse(res);
      if (!res.ok) {
        container.className = 'live-query-result is-error';
        const detail = formatApiErrorMessage(res.status, payload, isJson, raw);
        const hint = shouldShowProxyMisconfigHint(res.status, isJson, payload) ? apiMisconfigHint() : '';
        container.innerHTML = `请求失败：${escapeHtml(detail)}${hint}`;
        return;
      }
      if (!isJson || !payload) {
        throw new Error('响应不是 JSON（多半未把 /api 代理到查询服务）');
      }
      if (payload.code !== 0) {
        container.className = 'live-query-result is-error';
        container.innerHTML = `调用失败：${escapeHtml(sanitizeUserFacingText(payload.msg || `code=${payload.code}`))}
          <p class="hint">${payload.request_id ? 'request_id ' + escapeHtml(payload.request_id) : ''}</p>`;
        return;
      }
      const data = payload.data || {};
      const rowCap = trialUiPreviewCap(params, data);
      container.className = 'live-query-result is-valid';
      container.innerHTML = renderTrialResultView(data, rowCap);
      bindTrialResultViewToggle(container);
    } catch (e) {
      container.className = 'live-query-result is-error';
      container.innerHTML = `请求失败：${escapeHtml(e.message || String(e))}${apiMisconfigHint()}`;
    }
  }

  /** 通用试调：按接口元数据拼请求。 */
  async function runTrial(container, api, opts) {
    const token = getToken();
    if (!token) {
      container.className = 'live-query-result is-error';
      container.innerHTML = '请先在左侧填写授权码';
      return;
    }

    const isAccountApi = api.meta && api.meta.account === '是';
    const fromCurl = !!(opts && opts.fromCurl && opts.curlBody);
    let apiName = api.apiName || api.subtitle || api.id;
    let params;
    if (fromCurl) {
      const parsed = opts.curlBody;
      if (parsed.api_name) apiName = parsed.api_name;
      params = parsed.params != null ? parsed.params : {};
    } else {
      params = Object.assign({}, api.exampleParams || {}, (opts && opts.params) || {});
      if (!isAccountApi) {
        if (opts && opts.limit) params.limit = opts.limit;
        if (!params.limit) {
          const limitEl = document.getElementById('pg-limit');
          params.limit = limitEl ? Number(limitEl.value) || 5 : 5;
        }
      }
    }

    const body = { api_name: apiName, auth_code: token };
    if (params != null && typeof params === 'object' && Object.keys(params).length) {
      body.params = params;
    }

    container.className = 'live-query-result is-loading';
    container.innerHTML = '正在请求…';
    container.classList.remove('hidden');
    const base = trialBase() || '';
    const url = shouldUseApiProxy() ? '/api' : `${base}${api.endpoint || '/api'}`;
    try {
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(body),
      });
      const { raw, body: payload, isJson } = await readHttpResponse(res);
      if (!res.ok) {
        container.className = 'live-query-result is-error';
        const detail = formatApiErrorMessage(res.status, payload, isJson, raw);
        const hint = shouldShowProxyMisconfigHint(res.status, isJson, payload) ? apiMisconfigHint() : '';
        const reqId = isJson && payload && payload.request_id
          ? `<p class="hint">request_id ${escapeHtml(payload.request_id)}</p>` : '';
        container.innerHTML = `请求失败：${escapeHtml(detail)}${reqId}${hint}`;
        return;
      }
      if (!isJson || !payload) {
        throw new Error('响应不是 JSON（多半未把 /api 代理到查询服务）');
      }
      if (payload.code !== 0) {
        container.className = 'live-query-result is-error';
        container.innerHTML = `调用失败：${escapeHtml(sanitizeUserFacingText(payload.msg || `code=${payload.code}`))}
          <p class="hint">${payload.request_id ? 'request_id ' + escapeHtml(payload.request_id) : ''}</p>`;
        return;
      }
      const data = payload.data || {};
      const rowCap = trialUiPreviewCap(params, data);
      container.className = 'live-query-result is-valid';
      container.innerHTML = renderTrialResultView(data, rowCap);
      bindTrialResultViewToggle(container);
    } catch (e) {
      container.className = 'live-query-result is-error';
      const detail = e && e._htmlSnippet
        ? `<p class="hint muted">响应开头：<code>${escapeHtml(e._htmlSnippet.replace(/\s+/g, ' '))}</code>…</p>`
        : '';
      container.innerHTML = `请求失败：${escapeHtml(e.message || String(e))}
        ${apiMisconfigHint()}${detail}`;
    }
  }

  /* ------------------------------------------------------------ 路由 */

  /**
   * 欢迎页 / 卡片上的 <a href="#xxx">：仅靠 hashchange 在「从空 hash 首次点」
   * 或「重复点同一锚点」时可能不触发。统一走这里并显式 showApi。
   */
  function navigateToDocHash(href) {
    const raw = decodeURIComponent(String(href || '').replace(/^#/, ''));
    const { id, guideTab } = parseRouteFromHash(raw);
    if (!id) return;
    const next = '#' + id;
    if (location.hash === next) showApi(id, guideTab);
    else location.hash = next;
  }

  function bindExampleTabs(root) {
    if (!root) return;
    root.querySelectorAll('[data-example-tabs]').forEach((wrap) => {
      const bar = wrap.querySelector(':scope > .example-tabs-bar');
      if (!bar) return;
      const tabs = bar.querySelectorAll('.example-tab');
      const panels = wrap.querySelectorAll(':scope > .example-tab-panel');
      tabs.forEach((btn) => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          const tabId = btn.dataset.tab;
          tabs.forEach((t) => {
            const on = t === btn;
            t.classList.toggle('is-active', on);
            t.setAttribute('aria-selected', on ? 'true' : 'false');
          });
          panels.forEach((p) => p.classList.toggle('is-active', p.dataset.panel === tabId));
        });
      });
    });
  }

  function activateExampleTab(root, tabId) {
    if (!root || !tabId) return;
    const guideWrap = root.querySelector('.guide-tabs-wrap > [data-example-tabs]');
    const scope = guideWrap || root.querySelector('[data-example-tabs]');
    if (!scope) return;
    const btn = scope.querySelector(`:scope > .example-tabs-bar .example-tab[data-tab="${CSS.escape(tabId)}"]`);
    if (btn) btn.click();
  }

  function showApi(id, guideTab) {
    if (guideTab == null && typeof id === 'string') {
      const parsed = parseRouteFromHash(id);
      id = parsed.id;
      guideTab = parsed.guideTab;
    } else {
      id = normalizeRouteId(id);
    }
    const welcome = document.getElementById('welcome');
    const content = document.getElementById('api-content');
    const api = apiById(id);

    // 高亮导航
    document.querySelectorAll('.nav-link').forEach(a => {
      const ids = String(a.dataset.navId || '').split(',').filter(Boolean);
      a.classList.toggle('is-active', ids.includes(id));
    });
    document.querySelectorAll('.nav-code-link').forEach(a => {
      a.classList.toggle('is-active', a.dataset.navId === id);
    });

    if (!api) {
      welcome.classList.remove('hidden');
      content.classList.add('hidden');
      content.innerHTML = '';
      document.getElementById('mobile-topbar-title').textContent = 'tinyshare 数据接口服务';
      return;
    }

    expandNavGroupsForId(id);

    welcome.classList.add('hidden');
    content.classList.remove('hidden');
    content.innerHTML = renderApi(api);
    document.getElementById('mobile-topbar-title').textContent = api.title;

    bindExampleTabs(content);
    if (guideTab) activateExampleTab(content, guideTab);

    // 绑定复制按钮
    content.querySelectorAll('.code-copy-btn').forEach(btn => {
      btn.onclick = () => copyCode(btn);
    });

    content.querySelectorAll('.http-example-playground').forEach((pg) => {
      const apiId = pg.getAttribute('data-example-api');
      const pgApi = apiId ? apiById(apiId) || api : api;
      bindHttpCurlPlayground(pg, pgApi);
    });

    // 绑定试调按钮
    content.querySelectorAll('[data-live-run]').forEach(btn => {
      btn.onclick = () => {
        const type = btn.dataset.liveRun;
        const box = content.querySelector('[data-live-result]');
        if (!box) return;
        if (type === 'user' || type === 'key-info') runKeyInfo(box);
        else if (type === 'custom-playground') runCustomPlayground(box, api);
        else runTrial(box, api, { limit: 5 });
      };
    });

    if (api.liveQueryPanel && api.liveQueryPanel.type === 'custom-playground') {
      bindPlaygroundInputs(api.id);
    }

    // 接口页自带试调结果区时，先清空
    const autoBox = content.querySelector('[data-live-result]');
    if (autoBox) autoBox.className = 'live-query-result hidden';

    if (window.innerWidth <= 900) closeMobileNav();
    window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' });
  }

  function copyCode(btn) {
    const block = btn.closest('.code-block');
    const code = block && block.querySelector('code');
    if (!code) return;
    const text = code.textContent;
    const done = () => {
      const prev = btn.textContent;
      btn.textContent = '已复制';
      setTimeout(() => { btn.textContent = prev; }, 1400);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done).catch(() => fallbackCopy(text, done));
    } else {
      fallbackCopy(text, done);
    }
  }

  function fallbackCopy(text, done) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); done(); } catch (e) { /* ignore */ }
    document.body.removeChild(ta);
  }

  /* ------------------------------------------------------------ 侧栏交互 */

  function openMobileNav() {
    document.body.classList.add('nav-open');
    document.getElementById('sidebar-backdrop').hidden = false;
    document.getElementById('mobile-nav-toggle').setAttribute('aria-expanded', 'true');
  }

  function closeMobileNav() {
    document.body.classList.remove('nav-open');
    document.getElementById('sidebar-backdrop').hidden = true;
    document.getElementById('mobile-nav-toggle').setAttribute('aria-expanded', 'false');
  }

  function isMobileNav() { return window.innerWidth <= 900; }

  function renderWelcomeCatalog() {
    const box = document.getElementById('welcome-catalog');
    if (!box) return;
    const quick = ['quick-start', 'call-api', 'rate-limit', 'mcp', 'user', 'overview']
      .map(id => apiById(id)).filter(Boolean);
    box.innerHTML = `<div class="welcome-catalog-title">从这里开始</div>
      <div class="welcome-catalog-grid">
        ${quick.map(a => `<a class="welcome-card" href="#${escapeHtml(a.id)}">
          <span class="welcome-card-title">${escapeHtml(a.title)}</span>
          <span class="welcome-card-desc">${escapeHtml((a.description || '').slice(0, 48))}…</span>
        </a>`).join('')}
      </div>`;
  }

  function applySidebarWidth(px) {
    const w = Math.round(Math.min(SIDEBAR_W_MAX, Math.max(SIDEBAR_W_MIN, px)));
    document.documentElement.style.setProperty('--sidebar-w', `${w}px`);
    try { localStorage.setItem(SIDEBAR_W_KEY, String(w)); } catch (e) { /* ignore */ }
    return w;
  }

  function initSidebarResize() {
    const resizer = document.getElementById('sidebar-resizer');
    if (!resizer) return;

    try {
      const saved = parseInt(localStorage.getItem(SIDEBAR_W_KEY), 10);
      if (saved >= SIDEBAR_W_MIN && saved <= SIDEBAR_W_MAX) applySidebarWidth(saved);
      else applySidebarWidth(SIDEBAR_W_DEFAULT);
    } catch (e) { /* ignore */ }

    let startX = 0;
    let startW = 0;
    let dragging = false;

    const currentSidebarWidth = () => {
      const raw = getComputedStyle(document.documentElement).getPropertyValue('--sidebar-w').trim();
      const n = parseInt(raw, 10);
      return Number.isFinite(n) ? n : 260;
    };

    const onPointerMove = (clientX) => {
      if (!dragging) return;
      applySidebarWidth(startW + (clientX - startX));
    };

    const endDrag = () => {
      if (!dragging) return;
      dragging = false;
      document.body.classList.remove('sidebar-resize-active');
      resizer.classList.remove('is-dragging');
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', endDrag);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', endDrag);
      window.removeEventListener('touchcancel', endDrag);
    };

    const onMouseMove = (e) => onPointerMove(e.clientX);
    const onTouchMove = (e) => {
      if (e.touches[0]) onPointerMove(e.touches[0].clientX);
    };

    const startDrag = (clientX) => {
      if (isMobileNav()) return;
      dragging = true;
      startX = clientX;
      startW = currentSidebarWidth();
      document.body.classList.add('sidebar-resize-active');
      resizer.classList.add('is-dragging');
      window.addEventListener('mousemove', onMouseMove);
      window.addEventListener('mouseup', endDrag);
      window.addEventListener('touchmove', onTouchMove, { passive: true });
      window.addEventListener('touchend', endDrag);
      window.addEventListener('touchcancel', endDrag);
    };

    resizer.addEventListener('mousedown', (e) => {
      e.preventDefault();
      startDrag(e.clientX);
    });
    resizer.addEventListener('touchstart', (e) => {
      if (e.touches[0]) startDrag(e.touches[0].clientX);
    }, { passive: true });

    resizer.addEventListener('keydown', (e) => {
      if (isMobileNav()) return;
      const w = currentSidebarWidth();
      if (e.key === 'ArrowLeft') { e.preventDefault(); applySidebarWidth(w - 16); }
      else if (e.key === 'ArrowRight') { e.preventDefault(); applySidebarWidth(w + 16); }
      else if (e.key === 'Home') { e.preventDefault(); applySidebarWidth(SIDEBAR_W_MIN); }
      else if (e.key === 'End') { e.preventDefault(); applySidebarWidth(SIDEBAR_W_MAX); }
    });
  }

  function copyWeChatId(triggerBtn) {
    const root = triggerBtn?.closest?.('.wechat-contact');
    const idEl = root?.querySelector('.wechat-contact-id');
    const fromMobile = triggerBtn?.classList?.contains('mobile-wechat-btn');
    const mobileId = triggerBtn?.querySelector?.('.mobile-wechat-btn-id');
    const text = (
      idEl?.textContent ||
      (fromMobile ? mobileId?.textContent : '') ||
      'Aimuen2'
    ).trim();
    if (!text || !navigator.clipboard?.writeText) return;
    navigator.clipboard.writeText(text).then(() => {
      if (triggerBtn.classList.contains('wechat-contact-copy')) {
        const orig = triggerBtn.textContent;
        triggerBtn.textContent = '已复制';
        triggerBtn.classList.add('copied');
        setTimeout(() => {
          triggerBtn.textContent = orig;
          triggerBtn.classList.remove('copied');
        }, 1500);
      } else if (triggerBtn.classList.contains('mobile-wechat-btn')) {
        triggerBtn.classList.add('copied');
        setTimeout(() => triggerBtn.classList.remove('copied'), 1500);
      }
    });
  }

  function bindWeChatContact() {
    document.querySelectorAll('.wechat-contact-copy').forEach(btn => {
      btn.addEventListener('click', () => copyWeChatId(btn));
    });
    const mobileWechatBtn = document.getElementById('mobile-wechat-btn');
    if (mobileWechatBtn) {
      mobileWechatBtn.addEventListener('click', () => copyWeChatId(mobileWechatBtn));
    }
  }

  function init() {
    initSidebarResize();
    bindWeChatContact();

    // Token 记忆
    const tokenInput = document.getElementById('sidebar-token');
    tokenInput.value = getToken();
    tokenInput.addEventListener('input', () => {
      setToken(tokenInput.value);
      const id = normalizeRouteId((location.hash || '').replace(/^#/, ''));
      if (id && apiById(id)) showApi(id);
    });

    const trialBtn = document.getElementById('doc-trial-claim');
    if (trialBtn) trialBtn.addEventListener('click', () => { claimDocTrial(); });

    const toggleBtn = document.getElementById('sidebar-token-toggle');
    toggleBtn.addEventListener('click', () => {
      const show = tokenInput.type === 'password';
      tokenInput.type = show ? 'text' : 'password';
      toggleBtn.textContent = show ? '隐藏' : '显示';
    });

    // 搜索
    const search = document.getElementById('nav-search');
    search.addEventListener('input', () => {
      searchState.q = search.value.trim().toLowerCase();
      renderNav();
    });

    // 移动端导航
    document.getElementById('mobile-nav-toggle').addEventListener('click', () => {
      if (document.body.classList.contains('nav-open')) closeMobileNav();
      else openMobileNav();
    });
    document.getElementById('sidebar-backdrop').addEventListener('click', closeMobileNav);

    // 欢迎页内链（快速开始 / 调用示例 / 从这里开始卡片）
    document.getElementById('welcome').addEventListener('click', e => {
      const a = e.target.closest('a[href^="#"]');
      if (!a || a.href === '' || a.getAttribute('href') === '#') return;
      const href = a.getAttribute('href');
      if (!href || href.charAt(0) !== '#') return;
      e.preventDefault();
      navigateToDocHash(href);
    });

    // 导航点击（用事件委托，避免每次重渲染都绑定）
    document.getElementById('sidebar-nav').addEventListener('click', e => {
      const toggle = e.target.closest('.nav-group-toggle');
      if (toggle) {
        e.preventDefault();
        const li = toggle.closest('.nav-group');
        const key = li && li.getAttribute('data-nav-group-key');
        if (key) {
          const willCollapse = !li.classList.contains('is-collapsed');
          setNavGroupCollapsed(key, willCollapse);
        }
        return;
      }
      const link = e.target.closest('.nav-link');
      if (!link) return;
      if (isMobileNav()) closeMobileNav();
    });

    window.addEventListener('hashchange', () => {
      const raw = decodeURIComponent(location.hash.replace(/^#/, ''));
      const { id, guideTab } = parseRouteFromHash(raw);
      if ((raw === 'python-api' || raw === 'http-api') && location.hash !== '#call-api') {
        location.replace('#call-api');
        showApi('call-api', guideTab);
        return;
      }
      showApi(id, guideTab);
    });

    renderNav();
    renderWelcomeCatalog();

    const { id, guideTab } = parseRouteFromHash(decodeURIComponent(location.hash.replace(/^#/, '')));
    showApi(id || '', guideTab);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  // 暴露给无头测试用（浏览器里不影响任何行为）。
  if (typeof window !== 'undefined') {
    window.__docSite = {
      showApi: id => showApi(id),
      setSearch: q => { searchState.q = String(q || '').toLowerCase(); renderNav(); },
      apiIds: () => API_CONFIG.map(a => a.id),
      renderKeyInfo: (container, info) => renderKeyInfoCard(container, info),
    };
  }
})();
