export function authorized(request) {
  return Boolean(process.env.DEMO_TOKEN) &&
    request.headers.get('authorization') === 'Bearer ' + process.env.DEMO_TOKEN;
}
export function valid({ accountId, callId, cost }) {
  return typeof accountId === 'string' && /^acct-\d{2}$/.test(accountId) &&
    typeof callId === 'string' && /^[a-zA-Z0-9_-]{1,100}$/.test(callId) &&
    Number.isSafeInteger(cost) && cost > 0 && cost <= 100;
}
export function errorKind(error) {
  const s = String(error.message || error);
  if (error.code === '53300' || /too many connections|remaining connection slots|max clients|pool.*(timeout|exhaust)/i.test(s)) return 'connection';
  if (/timeout|timed out/i.test(s)) return 'timeout';
  return 'other';
}
