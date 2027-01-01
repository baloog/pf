// A self-contained Canvas animation. The site's existing theme switch controls the palette.
(() => {
  'use strict';
  const button = document.querySelector('#projects .project-atom');
  if (!button) return;
  const canvas = button.querySelector('canvas');
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const duration = 9600;
  const {sin, cos, sqrt, PI} = Math;
  const tau = PI * 2;
  const points = [];
  const orbit = [];
  const core = [];

  // A thin ribbon of dots around each orbital plane.
  for (let i = 0; i < 150; i++) {
    for (let row = -2; row <= 2; row++) {
      const angle = tau * (i + row * .32) / 150;
      orbit.push({
        angle,
        offset: row,
        size: .88 + .18 * sin(5 * angle + row) + .07 * cos(10 * angle)
      });
    }
  }
  // Fibonacci spacing distributes the nucleus particles over a sphere.
  for (let i = 0; i < 174; i++) {
    const y = 1 - 2 * (i + .5) / 174;
    core.push({y, r: sqrt(1 - y * y), a: i * PI * (3 - sqrt(5))});
  }
  function dot(x, y, radius, color, alpha = 1) {
    ctx.globalAlpha = alpha;
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, tau);
    ctx.fill();
  }
  function glow(x, y, radius, rgb, alpha) {
    const grad = ctx.createRadialGradient(x, y, 0, x, y, radius);
    grad.addColorStop(0, 'rgba(' + rgb + ',1)');
    grad.addColorStop(.38, 'rgba(' + rgb + ',.42)');
    grad.addColorStop(1, 'rgba(' + rgb + ',0)');
    dot(x, y, radius, grad, alpha);
  }
  function drawAtom(phase, light) {
    const t = tau * phase;
    const tilt = .107 * sin(t);
    const turn = .075 * sin(t * 2);
    const ct = cos(tilt), st = sin(tilt), cy = cos(turn), sy = sin(turn);
    const palette = light
      ? ['#9954ca', '#8235c7', '#7d24c0', '#6713aa', '#51008b']
      : ['#b260ef', '#c184fa', '#d592ff', '#e8b9ff', '#f7d9ff'];
    const glowRGB = light ? '157,53,228' : '183,65,255';
    const highlight = light ? '#7816bd' : '#fae2ff';
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.setTransform(canvas.width / 390, 0, 0, canvas.height / 256, canvas.width / 2, canvas.height / 2);
    let used = 0;

    // Project three inclined circular paths from 3D. A 120-degree turn
    // permutes the identical orbits and each electron takes the next one's place.
    for (let ring = 0; ring < 3; ring++) {
      const roll = (tau * ring + t) / 3;
      const c = cos(roll), s = sin(roll);
      const inclination = 1.255 + .035 * sin(3 * roll + .4);
      const ci = cos(inclination), si = sin(inclination);
      function project(a, radius, spread = 0) {
        const u = radius * cos(a);
        const v = radius * sin(a) * ci - spread * si;
        const w = radius * sin(a) * si + spread * ci;
        const x = u * c - v * s, y = u * s + v * c;
        const z = w * ct + y * st;
        const depth = z * cy - x * sy;
        const scale = 1 / (1 - depth / 1950);
        // Reuse the particle storage between frames, including after depth sorting.
        const point = points[used] || (points[used] = {});
        used++;
        point.x = (x * cy + z * sy) * scale;
        point.y = (y * ct - w * st) * .76 * scale;
        point.z = depth;
        point.electron = false;
        return point;
      }
      for (const p of orbit) {
        // Advance the mesh by 30 of its 150 samples per cycle.
        const base = p.angle + t / 5;
        const a = base + .022 * sin(t + base * 3);
        const twist = 3 * a - t + .6;
        const radius = 151 + p.offset * (3.1 + 1.1 * sin(twist));
        const q = project(a, radius, p.offset * 2.7 * cos(twist));
        const depth = (q.z / 165 + 1) / 2;
        q.size = p.size * (.81 + .65 * depth);
        q.alpha = (.61 + .39 * depth) * (1 - .1 * Math.abs(p.offset));
        q.color = palette[Math.round(4 * depth)];
      }
      const electron = .36 + ring * tau / 3 + t * (2 + 1/3);
      for (let j = 23; j >= 1; j--) {
        const q = project(electron - j * .022, 151);
        const weight = 1 - j / 24;
        q.size = .65 + weight * 1.9;
        q.alpha = .75 * weight * weight;
        q.color = highlight;
      }
      const bead = project(electron, 151);
      bead.electron = true;
    }
    // Draw the far side first so that the front paths pass over the back.
    points.sort((a, b) => a.z - b.z);
    for (const p of points) {
      if (!p.electron) {
        dot(p.x, p.y, p.size, p.color, p.alpha);
        continue;
      }
      const r = 5.5 + p.z * .008;
      glow(p.x, p.y, r * 3.5, glowRGB, light ? .35 : .92);
      dot(p.x, p.y, r + .8, light ? '#8c29d0' : '#d882ff', .78);
      dot(p.x, p.y, r * .83, light ? '#7318b4' : '#f1c1ff');
      dot(p.x - .18 * r, p.y - .24 * r, r * .49, light ? '#dba2ff' : '#fff', light ? .72 : 1);
    }
    const pulse = 1 + .04 * sin(t * 3);
    glow(0, 0, 43 * pulse, glowRGB, light ? .29 : .73);
    const radius = 17.2 * pulse;
    for (const p of core) {
      const x = p.r * cos(p.a + t);
      const z = p.r * sin(p.a + t);
      const y = p.y * ct - z * st;
      dot(radius * x, radius * y, .78 + .36 * z, z < 0 ? palette[1] : palette[4], .7 + .29 * z);
    }
    glow(-1, -2, 10.5 * pulse, light ? '120,0,189' : '250,202,255', light ? .54 : .84);
    ctx.globalAlpha = 1;
  }

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const picker = document.getElementById('pg-picker');
  let running = !reduced.matches;
  let visible = false;
  let elapsed = 0;
  let last = 0;
  let frame = 0;

  function paint() {
    drawAtom(elapsed / duration, document.body.classList.contains('light-mode'));
  }

  function tick(now) {
    if (last) elapsed = (elapsed + now - last) % duration;
    last = now;
    paint();
    frame = requestAnimationFrame(tick);
  }

  function sync() {
    cancelAnimationFrame(frame);
    last = 0;
    button.title = running ? 'Pause particle animation' : 'Play particle animation';
    button.setAttribute('aria-label', button.title);
    button.classList.toggle('is-paused', !running);
    if (!visible || document.hidden || picker.open) return;
    if (running) frame = requestAnimationFrame(tick);
    else paint();
  }

  button.disabled = false;
  button.addEventListener('click', () => { running = !running; sync(); });
  reduced.addEventListener('change', () => { running = !reduced.matches; sync(); });
  document.addEventListener('visibilitychange', sync);
  const changes = new MutationObserver(sync);
  changes.observe(document.body, { attributes: true, attributeFilter: ['class'] });
  changes.observe(picker, { attributes: true, attributeFilter: ['open'] });

  new ResizeObserver(() => {
    const scale = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(canvas.clientWidth * scale);
    canvas.height = Math.round(canvas.clientHeight * scale);
    sync();
  }).observe(canvas);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  }).observe(button);
})();
