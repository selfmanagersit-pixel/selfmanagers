(() => {
const TOKEN = '58aefb4d946c442ca6ebe52aff30ba47';
if (!TOKEN || /^(localhost|127\.|192\.168\.)/.test(location.hostname) || location.protocol === 'file:') return;
const s = document.createElement('script');
s.defer = true; s.src = 'https://static.cloudflareinsights.com/beacon.min.js';
s.setAttribute('data-cf-beacon', JSON.stringify({ token: TOKEN }));
document.head.appendChild(s);
})();
