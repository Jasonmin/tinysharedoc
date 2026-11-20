import { postJson } from '../lib/ttquery-proxy.js';

/**
 * 有效期与权限（对齐 minidoc/functions/api/user.js）。
 * 浏览器只传 auth_code；由 Function 转发 user 账户查询。
 */
export async function onRequestPost(context) {
  const { request, env } = context;
  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json({ code: 400, msg: '请求格式错误', data: null }, { status: 400 });
  }
  const auth =
    (typeof body.auth_code === 'string' && body.auth_code.trim()) ||
    (typeof body.token === 'string' && body.token.trim()) ||
    '';
  if (!auth) {
    return Response.json({ code: 400, msg: '请提供授权码', data: null }, { status: 400 });
  }

  return postJson(env, '/api', {
    api_name: 'user',
    auth_code: auth,
  });
}
