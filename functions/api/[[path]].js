import { proxyRequest } from '../lib/ttquery-proxy.js';

/** 其它 /api/*（如 health、catalog）透传上游。 */
export async function onRequest(context) {
  return proxyRequest(context.request, context.env);
}
