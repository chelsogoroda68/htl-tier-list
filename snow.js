let snowCanvas, snowFrame;

function startSnow() {
  stopSnow();
  const c = snowCanvas = document.createElement('canvas');
  c.style.cssText = 'position:fixed;left:0;top:0;width:100vw;height:100vh;pointer-events:none;z-index:9999';
  document.body.appendChild(c);
  const ctx = c.getContext('2d');
  const count = Math.min(300, Math.round(innerWidth / 6));
  const flakes = Array.from({ length: count }, () => ({
    x: Math.random(), y: Math.random(),
    r: 1 + Math.random() * 3, p: Math.random() * 6.28
  }));
  let last = performance.now();

  function draw(now) {
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    const w = c.clientWidth, h = c.clientHeight;
    if (c.width !== w || c.height !== h) { c.width = w; c.height = h; }
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = 'rgba(255,255,255,.85)';
    for (const f of flakes) {
      f.y += dt * f.r * 0.03;
      if (f.y > 1) { f.y = 0; f.x = Math.random(); }
      ctx.beginPath();
      ctx.arc(f.x * w + Math.sin(now / 1000 + f.p) * 15, f.y * h, f.r, 0, 6.28);
      ctx.fill();
    }
    snowFrame = requestAnimationFrame(draw);
  }
  snowFrame = requestAnimationFrame(draw);
}

function stopSnow() {
  cancelAnimationFrame(snowFrame);
  snowCanvas?.remove();
}

startSnow();
