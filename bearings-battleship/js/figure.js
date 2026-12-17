// Textbook-style bearing diagrams: N arrows at points, dashed paths, angle arcs, right-angle marks.
(function () {
  const rad = a => a * Math.PI / 180;
  const brg = (dx, dy) => (Math.atan2(dx, dy) * 180 / Math.PI + 360) % 360;
  function arc(cx, cy, r, a0, a1) {
    const sw = ((a1 - a0) % 360 + 360) % 360; if (sw < .5) return '';
    const p = a => [cx + r * Math.sin(rad(a)), cy - r * Math.cos(rad(a))], [x0, y0] = p(a0), [x1, y1] = p(a0 + sw);
    return `M${x0} ${y0}A${r} ${r} 0 ${sw > 180 ? 1 : 0} 1 ${x1} ${y1}`;
  }
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  // spec: {pts:{A:[x,y]}, segs:[[P,Q,dashed]], norths:[P], axes:[P], angles:[{at,from:'N'|'S',to,label,cw}], rights:[[V,P,Q]], lens:[[P,Q,label]], hl:{P:true}}
  function draw(svg, spec) {
    svg.setAttribute('viewBox', '-200 -200 400 400');
    const names = Object.keys(spec.pts), xs = names.map(n => spec.pts[n][0]), ys = names.map(n => spec.pts[n][1]);
    const minx = Math.min(...xs), maxx = Math.max(...xs), miny = Math.min(...ys), maxy = Math.max(...ys);
    const pad = 80, w = maxx - minx, h = maxy - miny, room = 400 - 2 * pad - 12;
    const s = Math.min(w > 1e-6 ? room / w : 1e9, h > 1e-6 ? room / h : 1e9, 1e9) === 1e9 ? 1 : Math.min(w > 1e-6 ? room / w : 1e9, h > 1e-6 ? room / h : 1e9);
    const ox = -200 + pad + (room - w * s) / 2, oy = -200 + pad + 12 + (room - h * s) / 2;
    const P = {}; names.forEach(n => P[n] = [ox + (spec.pts[n][0] - minx) * s, oy + (maxy - spec.pts[n][1]) * s]);
    const cx = names.reduce((a, n) => a + P[n][0], 0) / names.length, cy = names.reduce((a, n) => a + P[n][1], 0) / names.length;
    const dirTo = (a, b) => brg(spec.pts[b][0] - spec.pts[a][0], spec.pts[b][1] - spec.pts[a][1]);
    let g = ''; const arcDir = {};
    (spec.axes || []).forEach(n => { const [x, y] = P[n]; g += `<line x1="${x - 70}" y1="${y}" x2="${x + 70}" y2="${y}" stroke="var(--soft)" stroke-width="1.5"/><line x1="${x}" y1="${y}" x2="${x}" y2="${y + 70}" stroke="var(--soft)" stroke-width="1.5"/>`; });
    (spec.segs || []).forEach(([a, b, d]) => { g += `<line x1="${P[a][0]}" y1="${P[a][1]}" x2="${P[b][0]}" y2="${P[b][1]}" stroke="var(--ink)" stroke-width="2.5" ${d ? 'stroke-dasharray="7 6"' : ''}/>`; });
    [...new Set([...(spec.norths || []), ...(spec.axes || [])])].forEach(n => {
      const [x, y] = P[n], L = (spec.axes || []).includes(n) ? 70 : 54;
      g += `<line x1="${x}" y1="${y}" x2="${x}" y2="${y - L}" stroke="var(--red)" stroke-width="2"/><path d="M${x} ${y - L - 9}L${x - 5} ${y - L + 3}L${x + 5} ${y - L + 3}Z" fill="var(--red)"/><text x="${x}" y="${y - L - 16}" font-size="15" font-weight="700" fill="var(--red)" text-anchor="middle" class="cond">N</text>`;
    });
    (spec.angles || []).forEach(an => {
      const [x, y] = P[an.at], b = dirTo(an.at, an.to), from = an.from === 'S' ? 180 : 0;
      let a0, a1;
      if (an.cw) { a0 = 0; a1 = b; } else { const d = ((b - from) % 360 + 360) % 360; if (d <= 180) { a0 = from; a1 = b; } else { a0 = b; a1 = from; } }
      const sw = ((a1 - a0) % 360 + 360) % 360, r = an.cw ? 22 : 30, mid = a0 + sw / 2, lr = an.cw ? (sw < 50 ? 72 : 44) : sw < 25 ? 84 : sw < 45 ? 68 : 54; arcDir[an.at] = mid;
      g += `<path d="${arc(x, y, r, a0, a1)}" fill="none" stroke="var(--sea)" stroke-width="2.5"/>`;
      g += `<text x="${x + lr * Math.sin(rad(mid))}" y="${y - lr * Math.cos(rad(mid))}" font-size="16" font-weight="700" fill="var(--sea)" text-anchor="middle" dominant-baseline="middle" class="cond">${esc(an.label)}</text>`;
    });
    (spec.rights || []).forEach(([v, a, b]) => {
      const [x, y] = P[v], u = (q) => { const dx = P[q][0] - x, dy = P[q][1] - y, l = Math.hypot(dx, dy) || 1; return [dx / l * 11, dy / l * 11]; }, [ux, uy] = u(a), [vx, vy] = u(b);
      g += `<path d="M${x + ux} ${y + uy}L${x + ux + vx} ${y + uy + vy}L${x + vx} ${y + vy}" fill="none" stroke="var(--ink)" stroke-width="1.8"/>`;
    });
    (spec.lens || []).forEach(([a, b, l]) => {
      const mx = (P[a][0] + P[b][0]) / 2, my = (P[a][1] + P[b][1]) / 2, dx = P[b][0] - P[a][0], dy = P[b][1] - P[a][1], L = Math.hypot(dx, dy) || 1;
      let nx = -dy / L, ny = dx / L; if ((mx + nx - cx) ** 2 + (my + ny - cy) ** 2 > (mx - cx) ** 2 + (my - cy) ** 2) { nx = -nx; ny = -ny; }
      g += `<text x="${mx + nx * 18}" y="${my + ny * 18}" font-size="15" font-weight="600" fill="var(--ink)" text-anchor="middle" dominant-baseline="middle">${esc(l)}</text>`;
    });
    names.forEach(n => {
      const [x, y] = P[n]; let dx = x - cx, dy = y - cy; const l = Math.hypot(dx, dy); if (l < 1) { dx = -1; dy = 1; } else { dx /= l; dy /= l; }
      let off = 18; if (arcDir[n] != null) { off = 32; const m = (arcDir[n] + 180) * Math.PI / 180; dx = Math.sin(m); dy = -Math.cos(m); if (Math.abs(dx) < .35) dx = dx < 0 ? -.6 : .6; }
      g += `<circle cx="${x}" cy="${y}" r="5" fill="${(spec.hl || {})[n] ? 'var(--gold)' : 'var(--ink)'}"/><text x="${x + dx * off - (dx < 0 ? 4 : 0)}" y="${y + dy * off + 6}" font-size="19" font-weight="700" fill="var(--ink)" text-anchor="middle" class="cond">${esc(n)}</text>`;
    });
    svg.innerHTML = g;
  }
  window.BLFig = { draw };
})();
