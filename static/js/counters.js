const io = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  const el = e.target, end = +el.dataset.count, t0 = performance.now();
  (function tick(t){ const p = Math.min((t-t0)/1200,1); el.textContent = Math.round(end*(1-Math.pow(1-p,3))); if(p<1) requestAnimationFrame(tick); })(t0);
  io.unobserve(el);
}), { threshold: .6 });
document.querySelectorAll('.counter').forEach(el => io.observe(el));