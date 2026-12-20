(() => {
const LAUNCH = Date.UTC(2026, 11, 21, 13, 30);
const html = document.documentElement;
let skip = false;
try {
  if (/[?&]anteprima\b/.test(location.search)) sessionStorage.setItem('sm-anteprima', '1');
  skip = sessionStorage.getItem('sm-anteprima') === '1';
} catch (e) {}
if (skip) return;
let offset = 0;
const now = () => Date.now() + offset;
if (now() >= LAUNCH) return;

html.classList.add('prelaunch');
const st = document.createElement('style');
st.textContent = `
html.prelaunch,html.prelaunch body{overflow:hidden!important;background:#14091F!important}
html.prelaunch body>*:not(#launch){display:none!important}
#launch{position:fixed;inset:0;z-index:9999;display:grid;place-items:center;padding:24px 16px;background:radial-gradient(120% 90% at 50% 0%,#2a1145 0%,#14091F 60%);color:#fff;font-family:'Montserrat',system-ui,sans-serif;text-align:center;overflow:auto;transition:opacity .8s ease}
#launch.out{opacity:0}
.ln-in{width:min(920px,100%);display:flex;flex-direction:column;align-items:center;gap:clamp(18px,3vh,30px)}
.ln-logo{display:flex;align-items:center;gap:.6rem;font-family:'Anton',Impact,sans-serif;font-size:clamp(1.1rem,2vw,1.4rem);letter-spacing:.02em;text-transform:uppercase}
.ln-logo img{height:1.6em;width:auto}
.ln-eye{display:inline-flex;align-items:center;gap:.55rem;font-size:.78rem;font-weight:600;letter-spacing:.12em;text-transform:uppercase;color:#E4DAF4}
.ln-eye::before{content:'';width:8px;height:8px;border-radius:50%;background:#D535F0;box-shadow:0 0 0 0 rgba(213,53,240,.6);animation:lnp 1.8s infinite}
@keyframes lnp{70%{box-shadow:0 0 0 10px rgba(213,53,240,0)}100%{box-shadow:0 0 0 0 rgba(213,53,240,0)}}
.ln-h{font-family:'Anton',Impact,sans-serif;font-weight:400;text-transform:uppercase;font-size:clamp(2.6rem,8vw,6.2rem);line-height:.95;letter-spacing:.005em;margin:0}
.ln-h em{font-style:normal;color:transparent;-webkit-text-fill-color:transparent;-webkit-text-stroke:max(1.2px,.022em) #D535F0;display:block}
.ln-count{display:flex;align-items:flex-start;justify-content:center;gap:clamp(6px,1.6vw,18px)}
.ln-u{min-width:clamp(64px,15vw,150px);padding:clamp(12px,2vw,22px) clamp(8px,1.4vw,16px);border-radius:clamp(16px,2vw,26px);background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.12)}
.ln-u b{display:block;font-family:'Anton',Impact,sans-serif;font-weight:400;font-size:clamp(2.4rem,8vw,6rem);line-height:1;font-variant-numeric:tabular-nums}
.ln-u span{display:block;margin-top:.45rem;font-size:.68rem;font-weight:600;letter-spacing:.12em;text-transform:uppercase;color:#E4DAF4;opacity:.8}
.ln-sep{font-family:'Anton',Impact,sans-serif;font-size:clamp(2rem,6vw,4.4rem);line-height:1.25;color:#D535F0}
.ln-p{max-width:44ch;margin:0;color:rgba(255,255,255,.72);font-size:clamp(.95rem,1.4vw,1.1rem);line-height:1.55}
.ln-btns{display:flex;flex-wrap:wrap;justify-content:center;gap:.6rem}
.ln-btns a{display:inline-flex;align-items:center;gap:.5rem;padding:.8rem 1.25rem;border-radius:100px;font-weight:600;font-size:.95rem;color:#14091F;background:#fff;text-decoration:none;transition:transform .3s,background .3s}
.ln-btns a.ln-ghost{background:transparent;color:#fff;border:1px solid rgba(255,255,255,.3)}
.ln-btns a:hover{transform:translateY(-2px)}
.ln-done .ln-count{opacity:.35}
@media (max-width:520px){.ln-sep{display:none}.ln-count{gap:8px;width:100%}.ln-u{min-width:0;flex:1;padding:14px 4px}.ln-u span{font-size:.6rem;letter-spacing:.06em}}
@media (prefers-reduced-motion:reduce){.ln-eye::before{animation:none}#launch{transition:none}}`;
document.head.appendChild(st);

const pad = n => String(n).padStart(2, '0');
const build = () => {
  const d = document.createElement('div');
  d.id = 'launch'; d.setAttribute('role', 'region'); d.setAttribute('aria-label', 'Conto alla rovescia');
  d.innerHTML = `<div class="ln-in">
    <div class="ln-logo"><img src="/images/logo-mark-white.png" alt="" width="600" height="383">Selfmanagers</div>
    <span class="ln-eye">21 dicembre · ore 14:30</span>
    <h1 class="ln-h">Il nuovo sito <em>sta arrivando</em></h1>
    <div class="ln-count" aria-live="off">
      <div class="ln-u" data-u="d"><b>00</b><span>Giorni</span></div><span class="ln-sep" data-s>:</span>
      <div class="ln-u"><b data-u="h">00</b><span>Ore</span></div><span class="ln-sep">:</span>
      <div class="ln-u"><b data-u="m">00</b><span>Minuti</span></div><span class="ln-sep">:</span>
      <div class="ln-u"><b data-u="s">00</b><span>Secondi</span></div>
    </div>
    <p class="ln-p">Siti web, social e fotografia. Nel frattempo puoi scriverci quando vuoi.</p>
    <div class="ln-btns"><a href="https://wa.me/393311471560" target="_blank" rel="noopener">Scrivici su WhatsApp</a><a class="ln-ghost" href="https://www.instagram.com/selfmanagers" target="_blank" rel="noopener">Instagram</a></div>
  </div>`;
  document.body.prepend(d);
  const q = s => d.querySelector(s), dayBox = q('[data-u="d"]'), daySep = q('[data-s]');
  const tick = () => {
    let t = Math.max(0, LAUNCH - now());
    const D = Math.floor(t / 864e5), H = Math.floor(t / 36e5) % 24, M = Math.floor(t / 6e4) % 60, S = Math.floor(t / 1e3) % 60;
    dayBox.style.display = daySep.style.display = D ? '' : 'none';
    dayBox.querySelector('b').textContent = pad(D); q('[data-u="h"]').textContent = pad(H); q('[data-u="m"]').textContent = pad(M); q('[data-u="s"]').textContent = pad(S);
    if (!t) {
      clearInterval(iv); d.classList.add('ln-done');
      q('.ln-h').innerHTML = 'Ci siamo. <em>Benvenuti!</em>';
      setTimeout(() => { d.classList.add('out'); setTimeout(() => location.reload(), 700); }, 1400);
    }
  };
  const iv = setInterval(tick, 250); tick();
};
document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', build) : build();

fetch(location.pathname, { method: 'HEAD', cache: 'no-store' }).then(r => {
  const s = Date.parse(r.headers.get('date'));
  if (s) offset = s - Date.now();
}).catch(() => {});
})();
