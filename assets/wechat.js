const bubble = document.createElement('div');
bubble.id = 'wechat-qr-bubble';
bubble.hidden = true;
bubble.style.cssText = 'position:fixed;z-index:2147483647;padding:5px;border:1px solid #ddd;border-radius:12px;background:white;box-shadow:0 4px 20px #0002;line-height:0';
const qr = document.createElement('img');
qr.src = '/assets/wechat-qr.png';
qr.alt = '扫码添加微信';
qr.style.cssText = 'width:min(200px,72vw,44vh);height:auto;aspect-ratio:1';
bubble.append(qr);
document.body.append(bubble);
const selector = '[data-wechat-qr]';
let active;
let timer;
function hide() {
  clearTimeout(timer);
  active?.setAttribute('aria-expanded','false');
  active = null;
  bubble.hidden = true;
}
function position() {
  if (!active) return;
  const r = active.getBoundingClientRect();
  if (!active.isConnected || r.bottom < 0 || r.top > innerHeight) return hide();
  const w = bubble.offsetWidth, h = bubble.offsetHeight;
  bubble.style.left = Math.max(8, Math.min(innerWidth-w-8, r.left+(r.width-w)/2))+'px';
  bubble.style.top = (r.top >= h+8 ? r.top-h-6 : Math.min(innerHeight-h-4,r.bottom+6))+'px';
}
function show(el) {
  hide();
  active = el;
  el.setAttribute('aria-expanded','true');
  bubble.hidden = false;
  position();
}
document.addEventListener('pointerover', e => {
  if (e.pointerType === 'touch') return;
  const el = e.target.closest(selector);
  if (el) show(el);
  if (bubble.contains(e.target)) clearTimeout(timer);
});
document.addEventListener('pointerout', e => {
  if (e.pointerType !== 'touch' && (e.target.closest(selector) || bubble.contains(e.target))) timer = setTimeout(hide,180);
});
document.addEventListener('focusin', e => {
  if (e.target.matches(selector)) show(e.target);
  else hide();
});
document.addEventListener('click', e => {
  const el = e.target.closest(selector);
  if (el) show(el);
  else if (!bubble.contains(e.target)) hide();
});
document.addEventListener('keydown', e => { if (e.key === 'Escape') hide(); });
window.addEventListener('resize',position);
window.addEventListener('scroll',position,true);
