/**
 * Cloudflare Pages → tt-query 反代（对齐 minidoc/minishare-proxy、tsq-doc/_lib/proxy.js）。
 * Workers 不能 fetch 裸 IP，默认用网关域名；可在 Pages 环境变量覆盖 TTQUERY_ORIGIN。
 */
const DEFAULT_UPSTREAM = 'http://ts.mintree.site:9091';

function isIpv4Host(host) {
  return /^\d{1,3}(\.\d{1,3}){3}$/.test(host);
}

/** Workers 不能 fetch 裸 IP（1003）；环境变量若误写 IP 则回退默认域名。 */
export function upstreamBase(env) {
  const raw = env && (env.TTQUERY_ORIGIN || env.TTSHARE_QUERY_BASE);
  const base = String(raw || DEFAULT_UPSTREAM).replace(/\/$/, '');
  try {
    const host = new URL(base).hostname;
    if (isIpv4Host(host)) return DEFAULT_UPSTREAM;
  } catch {
    return DEFAULT_UPSTREAM;
  }
  return base;
}

/** 透传当前 /api/... 路径到上游（保留 query）。 */
export async function proxyRequest(request, env) {
  const base = upstreamBase(env);
  const src = new URL(request.url);
  const dest = base + src.pathname + src.search;

  const headers = new Headers(request.headers);
  headers.delete('host');

  const method = request.method;
  const init = {
    method,
    headers,
    redirect: 'manual',
  };
  if (method !== 'GET' && method !== 'HEAD') {
    init.body = request.body;
  }

  try {
    const upstream = await fetch(dest, init);
    const outHeaders = new Headers(upstream.headers);
    outHeaders.delete('transfer-encoding');
    return new Response(upstream.body, {
      status: upstream.status,
      statusText: upstream.statusText,
      headers: outHeaders,
    });
  } catch {
    return Response.json(
      { code: 502, msg: '无法连接查询服务，请稍后重试', data: null },
      { status: 502 },
    );
  }
}

function clientIpHeaders(clientRequest) {
  const headers = {};
  if (!clientRequest || !clientRequest.headers) return headers;
  const cf = clientRequest.headers.get('CF-Connecting-IP');
  const xff = clientRequest.headers.get('X-Forwarded-For');
  const xri = clientRequest.headers.get('X-Real-IP');
  if (cf) headers['CF-Connecting-IP'] = cf;
  if (xff) headers['X-Forwarded-For'] = xff;
  else if (cf) headers['X-Forwarded-For'] = cf;
  if (xri) headers['X-Real-IP'] = xri;
  return headers;
}

/** POST JSON 到上游指定路径，统一返回 tt-query 结构。 */
export async function postJson(env, upstreamPath, body, clientRequest) {
  const base = upstreamBase(env);
  const url = `${base}${upstreamPath.startsWith('/') ? upstreamPath : `/${upstreamPath}`}`;

  try {
    const upstream = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        ...clientIpHeaders(clientRequest),
      },
      body: JSON.stringify(body),
    });
    const text = await upstream.text();
    let payload;
    try {
      payload = JSON.parse(text);
    } catch {
      const snip = text.trimStart().slice(0, 120);
      return Response.json(
        {
          code: 502,
          msg: '上游返回非 JSON（可能被备案页或 WAF 拦截）',
          data: null,
          _snippet: snip,
        },
        { status: 502 },
      );
    }
    return Response.json(payload, { status: upstream.status });
  } catch {
    return Response.json(
      { code: 502, msg: '无法连接查询服务，请稍后重试', data: null },
      { status: 502 },
    );
  }
}
