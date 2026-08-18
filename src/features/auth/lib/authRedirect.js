export function getSafeReturnTo(search) { const target = new URLSearchParams(search).get('returnTo'); return target?.startsWith('/') && !target.startsWith('//') ? target : '/'; }
export function getAuthRedirectUrl(path) { return `${window.location.origin}${path}`; }
