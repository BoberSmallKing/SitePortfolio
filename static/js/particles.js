const c = document.getElementById('stars');
if (c) {
  const x = c.getContext('2d'); let w, h, d = [];
  const resize = () => { w = c.width = c.offsetWidth; h = c.height = c.offsetHeight; };
  resize(); addEventListener('resize', resize);
  for (let i = 0; i < 60; i++) d.push({ x: Math.random()*w, y: Math.random()*h, r: Math.random()*1.6+.4, s: Math.random()*.3+.05, a: Math.random(), col: Math.random()>.5?'244,228,9':'34,197,94' });
  (function loop(){ x.clearRect(0,0,w,h); d.forEach(p=>{ p.y-=p.s; if(p.y<0)p.y=h; p.a+=.02; x.fillStyle=`rgba(${p.col},${.3+.5*Math.abs(Math.sin(p.a))})`; x.beginPath(); x.arc(p.x,p.y,p.r,0,7); x.fill(); }); requestAnimationFrame(loop); })();
}