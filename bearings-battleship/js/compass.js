// Shared compass drawing (host screen + phones) and bearing helpers.
(function () {
  const R = 150;
  const norm = t => ((Math.round(t) % 360) + 360) % 360;
  const f3 = t => String(norm(t)).padStart(3, '0') + '°';
  function cmp(t) {
    t = norm(t);
    if (t % 90 === 0) return 'Due ' + 'NESW'[t / 90];
    if (t < 90) return `N${t}°E`; if (t < 180) return `S${180 - t}°E`;
    if (t < 270) return `S${t - 180}°W`; return `N${360 - t}°W`;
  }
  const pt = (cx, cy, r, a) => [cx + r * Math.sin(a * Math.PI / 180), cy - r * Math.cos(a * Math.PI / 180)];
  function arc(cx, cy, r, a0, a1) {
    const sw = ((a1 - a0) % 360 + 360) % 360; if (sw < 0.5) return '';
    const [x0, y0] = pt(cx, cy, r, a0), [x1, y1] = pt(cx, cy, r, a0 + sw);
    return `M${x0} ${y0}A${r} ${r} 0 ${sw > 180 ? 1 : 0} 1 ${x1} ${y1}`;
  }

  let ring = '';
  for (let a = 0; a < 360; a += 5) {
    const big = a % 30 === 0, ten = a % 10 === 0, [x0, y0] = pt(0, 0, R, a), [x1, y1] = pt(0, 0, R - (big ? 14 : ten ? 9 : 5), a);
    ring += `<line x1="${x0}" y1="${y0}" x2="${x1}" y2="${y1}" stroke="var(--soft)" stroke-width="${big ? 2 : 1}"/>`;
    if (big && a % 90) { const [tx, ty] = pt(0, 0, R + 15, a); ring += `<text x="${tx}" y="${ty}" font-size="12" fill="var(--soft)" text-anchor="middle" dominant-baseline="middle">${String(a).padStart(3, '0')}</text>`; }
  }
  [['N', 0], ['E', 90], ['S', 180], ['W', 270]].forEach(([l, a]) => { const [x, y] = pt(0, 0, R + 30, a); ring += `<text x="${x}" y="${y}" font-size="20" font-weight="700" fill="${l === 'N' ? 'var(--red)' : 'var(--ink)'}" text-anchor="middle" dominant-baseline="middle" class="cond">${l}</text>`; });
  ring += `<circle r="${R}" fill="none" stroke="var(--line)" stroke-width="2"/><line x1="-150" y1="0" x2="150" y2="0" stroke="var(--line)" stroke-width="2"/><line x1="0" y1="0" x2="0" y2="150" stroke="var(--line)" stroke-width="2"/>`;

  function Compass(svg, opt = {}) {
    svg.setAttribute('viewBox', '-200 -200 400 400');
    svg.innerHTML = ring + `<line x1="0" y1="0" x2="0" y2="-150" stroke="var(--red)" stroke-width="3"/><path d="M0 -162L-7 -146L7 -146Z" fill="var(--red)"/>
<g class="dots"></g><g class="trig"></g><line class="ab" stroke="var(--ink)" stroke-width="3" stroke-linecap="round"/>
<path class="arc" fill="none" stroke="var(--sea)" stroke-width="5" stroke-linecap="round"/><text class="lab cond" font-size="18" font-weight="700" fill="var(--sea)" text-anchor="middle" dominant-baseline="middle"></text>
<circle r="7" fill="var(--ink)"/><text x="-14" y="22" font-size="18" font-weight="700" fill="var(--ink)" class="cond">A</text>
<circle class="b" r="11" fill="var(--sea)" stroke="var(--panel)" stroke-width="3"/><text class="bl cond" font-size="18" font-weight="700" fill="var(--ink)">B</text>`;
    const q = s => svg.querySelector(s);
    const st = { th: 0, showB: true, label: null, arc: false, trig: null, dots: [] };
    function render() {
      let d = 120, th = st.th;
      const tg = q('.trig'); tg.innerHTML = '';
      if (st.trig) {
        const t = st.trig, hyp = Math.hypot(t.L1, t.L2), s = 135 / hyp, dy = (t.d1 === 'N' ? -1 : 1) * t.L1 * s, dx = (t.d2 === 'E' ? 1 : -1) * t.L2 * s, sy = Math.sign(dy), sx = Math.sign(dx);
        th = (Math.atan2(dx, -dy) * 180 / Math.PI + 360) % 360; d = 135;
        tg.innerHTML = `<path d="M0 0L0 ${dy}L${dx} ${dy}" fill="none" stroke="var(--ink)" stroke-width="2.5" stroke-dasharray="7 5"/>
<path d="M0 ${dy - sy * 11}L${sx * 11} ${dy - sy * 11}L${sx * 11} ${dy}" fill="none" stroke="var(--ink)" stroke-width="2"/>
<text x="${-sx * 30}" y="${dy / 2}" font-size="17" font-weight="600" fill="var(--ink)" text-anchor="middle" dominant-baseline="middle">${t.L1} km</text>
<text x="${dx / 2}" y="${dy + sy * 20}" font-size="17" font-weight="600" fill="var(--ink)" text-anchor="middle" dominant-baseline="middle">${t.L2} km</text>
<text x="${-sx * 18 - 5}" y="${dy + sy * 18 + 6}" font-size="18" font-weight="700" fill="var(--ink)" class="cond">P</text>`;
      }
      const [bx, by] = pt(0, 0, d, th), vis = st.showB ? '' : 'none';
      const ab = q('.ab'); ab.setAttribute('x1', 0); ab.setAttribute('y1', 0); ab.setAttribute('x2', bx); ab.setAttribute('y2', by); ab.style.display = vis;
      const b = q('.b'); b.setAttribute('cx', bx); b.setAttribute('cy', by); b.style.display = vis;
      const [lx, ly] = pt(bx, by, 22, th + 60), bl = q('.bl'); bl.setAttribute('x', lx - 5); bl.setAttribute('y', ly + 6); bl.style.display = vis;
      q('.arc').setAttribute('d', st.arc && st.showB ? arc(0, 0, 38, 0, th) : '');
      const [ax, ay] = pt(0, 0, 66, th / 2), lab = q('.lab'); lab.setAttribute('x', ax); lab.setAttribute('y', ay); lab.textContent = st.label || '';
      q('.dots').innerHTML = st.dots.map(o => { const [x, y] = pt(0, 0, R - 2, o.th); return `<circle cx="${x}" cy="${y}" r="6" fill="${o.ok ? '#2a8a4a' : 'var(--red)'}" opacity=".7"/>`; }).join('');
    }
    if (opt.drag) {
      let drag = false; svg.style.touchAction = 'none'; svg.tabIndex = 0;
      const move = e => { const m = svg.getScreenCTM().inverse(), p = new DOMPoint(e.clientX, e.clientY).matrixTransform(m); st.th = norm(Math.atan2(p.x, -p.y) * 180 / Math.PI); render(); opt.onMove && opt.onMove(st.th); };
      svg.addEventListener('pointerdown', e => { if (svg.dataset.lock) return; drag = true; svg.setPointerCapture(e.pointerId); move(e); });
      svg.addEventListener('pointermove', e => { if (drag) move(e); });
      svg.addEventListener('pointerup', () => drag = false); svg.addEventListener('pointercancel', () => drag = false);
      svg.addEventListener('keydown', e => {
        if (svg.dataset.lock) return; const s = e.shiftKey ? 10 : 1;
        if (e.key === 'ArrowRight' || e.key === 'ArrowUp') st.th = norm(st.th + s); else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') st.th = norm(st.th - s); else return;
        e.preventDefault(); render(); opt.onMove && opt.onMove(st.th);
      });
    }
    render();
    return { set(o) { Object.assign(st, { label: null, arc: false, trig: null, dots: [], showB: true }, o); render(); }, nudge(o) { Object.assign(st, o); render(); }, get th() { return st.th; } };
  }
  window.BL = { Compass, norm, f3, cmp };
})();
