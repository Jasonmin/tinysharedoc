import { proxyRequest } from '../lib/ttquery-proxy.js';

/** 文档站在线试调：透传 POST /api/ttshare */
export async function onRequest(context) {
  return proxyRequest(context.request, context.env);
}
