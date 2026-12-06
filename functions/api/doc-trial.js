import { postJson } from '../lib/ttquery-proxy.js';

/** 文档站自助领独立权限试用码（对齐 user.js，固定走上游 /api/doc-trial）。 */
export async function onRequestPost(context) {
  const { request, env } = context;
  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json({ code: 400, msg: '请求格式错误', data: null }, { status: 400 });
  }
  const deviceId = typeof body.device_id === 'string' ? body.device_id.trim() : '';
  if (!deviceId) {
    return Response.json({ code: 400, msg: '请提供 device_id', data: null }, { status: 400 });
  }
  return postJson(env, '/api/doc-trial', { device_id: deviceId }, request);
}