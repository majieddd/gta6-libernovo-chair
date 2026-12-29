document.addEventListener('click', ev => {
  const b = ev.target.closest('[data-seek]'); if (!b) return;
  const v = document.getElementById('all'), t = Number(b.dataset.seek);
  const go = () => { v.currentTime = t; v.play().catch(() => {}); };
  v.readyState > 0 ? go() : (v.addEventListener('loadedmetadata', go, { once: true }), v.load());
  v.scrollIntoView({ block: 'nearest' });
});
