document.addEventListener('click', ev => {
  const b = ev.target.closest('[data-seek]'); if (!b) return;
  const v = document.getElementById('all'), t = Number(b.dataset.seek);
  const go = () => { v.currentTime = t; v.play().catch(() => {}); };
  v.readyState > 0 ? go() : (v.addEventListener('loadedmetadata', go, { once: true }), v.load());
  v.scrollIntoView({ block: 'nearest' });
});
// In order tab: name the original file on screen and mark the part that is playing.
if (typeof SHOTS !== 'undefined') {
  const v = document.getElementById('all'), now = document.getElementById('now'), parts = [...document.querySelectorAll('.part')];
  const hms = t => [Math.floor(t / 3600), String(Math.floor(t % 3600 / 60)).padStart(2, '0'), String(Math.floor(t % 60)).padStart(2, '0')].join(':');
  const show = () => {
    const t = v.currentTime + 0.02; let s = SHOTS[0]; for (const x of SHOTS) if (x[0] <= t) s = x;
    now.textContent = s[1] + ', ' + hms(s[2] + t - s[0]) + ' in ' + s[3];
    parts.forEach(p => t >= +p.dataset.from && t < +p.dataset.to ? p.setAttribute('aria-current', 'true') : p.removeAttribute('aria-current'));
  };
  for (const e of ['timeupdate', 'seeked', 'play']) v.addEventListener(e, show);
}
