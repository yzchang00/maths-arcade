// Shared sea map (km grid, north up) for the projector and phones.
(function () {
  const W = 30, H = 20, K = 20, M = 22;               // 30 x 20 km, 20 px per km
  const X = x => M + x * K, Y = y => M + (H - y) * K;
  const TEAMS = [
    { name: 'Red Fleet', color: '#e24b4a' }, { name: 'Blue Fleet', color: '#2f80ed' }, { name: 'Green Fleet', color: '#27a35a' },
    { name: 'Gold Fleet', color: '#d49a12' }, { name: 'Purple Fleet', color: '#8e5bd6' }, { name: 'Teal Fleet', color: '#139a9a' }
  ];
  const BASES = [[3, 3], [27, 17], [27, 3], [3, 17], [15, 2], [15, 18]];
  const brg = (dx, dy) => (Math.atan2(dx, dy) * 180 / Math.PI + 360) % 360;
  const land = (from, b, d) => [from[0] + d * Math.sin(b * Math.PI / 180), from[1] + d * Math.cos(b * Math.PI / 180)];
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  let base = `<rect x="0" y="0" width="${2 * M + W * K}" height="${2 * M + H * K}" fill="light-dark(#d6ebf4,#0c2737)"/>`;
  for (let x = 0; x <= W; x++) base += `<line x1="${X(x)}" y1="${Y(0)}" x2="${X(x)}" y2="${Y(H)}" stroke="light-dark(#1f6f9e,#7fc3e8)" stroke-width="${x % 5 ? .5 : 1.2}" opacity="${x % 5 ? .25 : .45}"/>`;
  for (let y = 0; y <= H; y++) base += `<line x1="${X(0)}" y1="${Y(y)}" x2="${X(W)}" y2="${Y(y)}" stroke="light-dark(#1f6f9e,#7fc3e8)" stroke-width="${y % 5 ? .5 : 1.2}" opacity="${y % 5 ? .25 : .45}"/>`;
  for (let x = 0; x <= W; x += 5) base += `<text x="${X(x)}" y="${Y(0) + 16}" font-size="11" fill="var(--soft)" text-anchor="middle">${x}</text>`;
  for (let y = 5; y <= H; y += 5) base += `<text x="${X(0) - 6}" y="${Y(y) + 4}" font-size="11" fill="var(--soft)" text-anchor="end">${y}</text>`;
  base += `<g transform="translate(${X(W) - 18},${Y(H) + 22})"><path d="M0 -14L6 6L0 2L-6 6Z" fill="var(--red)"/><text y="20" font-size="13" font-weight="700" fill="var(--red)" text-anchor="middle" class="cond">N</text></g>`;
  base += `<text x="${X(W) - 4}" y="${Y(0) - 6}" font-size="11" fill="var(--soft)" text-anchor="end">1 square = 1 km</text>`;

  function ship(x, y, color, label, me) {
    return `<g transform="translate(${X(x)},${Y(y)})">${me ? '<circle r="22" fill="none" stroke="var(--gold)" stroke-width="3"/>' : ''}
<path d="M-15 2L15 2L10 9L-10 9Z" fill="${color}" stroke="#fff" stroke-width="1.5"/><rect x="-4" y="-9" width="8" height="11" fill="${color}" stroke="#fff" stroke-width="1.5"/><circle r="3" fill="#fff"/>
${label ? `<text y="-15" font-size="13" font-weight="700" fill="${color}" text-anchor="middle" stroke="light-dark(#fff,#0c2737)" stroke-width="3" paint-order="stroke" class="cond">${esc(label)}</text>` : ''}</g>`;
  }

  // o: {teams:n, me, target:[x,y], hint:bool, shots:[{from,to,hit,color}], sunk:[[x,y]], hidden:[[x,y]], mark:[x,y]}
  function draw(svg, o) {
    svg.setAttribute('viewBox', `0 0 ${2 * M + W * K} ${2 * M + H * K}`);
    let g = base;
    (o.sunk || []).forEach(([x, y]) => g += `<g transform="translate(${X(x)},${Y(y)})" opacity=".8"><path d="M-8 -8L8 8M8 -8L-8 8" stroke="light-dark(#333,#ccc)" stroke-width="3"/></g>`);
    if (o.target && o.hint && o.me != null) {
      const [sx, sy] = BASES[o.me], [tx, ty] = o.target, dx = tx - sx, dy = ty - sy;
      g += `<path d="M${X(sx)} ${Y(sy)}L${X(tx)} ${Y(sy)}L${X(tx)} ${Y(ty)}" fill="none" stroke="var(--gold)" stroke-width="2.5" stroke-dasharray="6 5"/>`;
      g += `<text x="${X(sx + dx / 2)}" y="${Y(sy) + (dy > 0 ? 18 : -10)}" font-size="14" font-weight="700" fill="var(--gold)" text-anchor="middle" stroke="light-dark(#fff,#0c2737)" stroke-width="3" paint-order="stroke">${Math.abs(dx)} km ${dx > 0 ? 'E' : 'W'}</text>`;
      g += `<text x="${X(tx) + (dx > 0 ? 8 : -8)}" y="${Y(sy + dy / 2)}" font-size="14" font-weight="700" fill="var(--gold)" text-anchor="${dx > 0 ? 'start' : 'end'}" stroke="light-dark(#fff,#0c2737)" stroke-width="3" paint-order="stroke">${Math.abs(dy)} km ${dy > 0 ? 'N' : 'S'}</text>`;
    }
    for (let i = 0; i < (o.teams || 0); i++) g += ship(BASES[i][0], BASES[i][1], TEAMS[i].color, TEAMS[i].name.split(' ')[0], o.me === i);
    if (o.target) { const [x, y] = o.target; g += `<g><circle class="ping" cx="${X(x)}" cy="${Y(y)}" r="8" fill="none" stroke="var(--red)" stroke-width="3"/><circle cx="${X(x)}" cy="${Y(y)}" r="7" fill="var(--red)"/><path d="M${X(x) - 6} ${Y(y) - 6}L${X(x) + 6} ${Y(y) + 6}M${X(x) + 6} ${Y(y) - 6}L${X(x) - 6} ${Y(y) + 6}" stroke="#fff" stroke-width="2"/></g>`; }
    (o.shots || []).forEach(s => {
      const x1 = X(s.from[0]), y1 = Y(s.from[1]), x2 = X(Math.max(-1, Math.min(W + 1, s.to[0]))), y2 = Y(Math.max(-1, Math.min(H + 1, s.to[1]))), len = Math.hypot(x2 - x1, y2 - y1);
      g += `<line class="shell" style="--len:${len}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${s.color}" stroke-width="2" stroke-dasharray="${len}" stroke-dashoffset="${len}" opacity=".8"/>`;
      g += s.hit ? `<g class="pop"><circle cx="${x2}" cy="${y2}" r="11" fill="#ff8a1f"/><circle cx="${x2}" cy="${y2}" r="5" fill="#fff3b0"/></g>`
                 : `<circle class="pop" cx="${x2}" cy="${y2}" r="7" fill="none" stroke="light-dark(#fff,#cfe8f5)" stroke-width="2.5"/>`;
    });
    (o.hidden || []).forEach(([x, y]) => g += `<g class="pop"><circle cx="${X(x)}" cy="${Y(y)}" r="14" fill="none" stroke="#ff8a1f" stroke-width="3"/><text x="${X(x)}" y="${Y(y) - 20}" font-size="13" font-weight="700" fill="#ff8a1f" text-anchor="middle" stroke="light-dark(#fff,#0c2737)" stroke-width="3" paint-order="stroke">Hidden pirate!</text></g>`);
    if (o.mark) { const [x, y] = o.mark; g += `<circle cx="${X(x)}" cy="${Y(y)}" r="9" fill="none" stroke="var(--gold)" stroke-width="3"/><text x="${X(x)}" y="${Y(y) + 24}" font-size="13" font-weight="700" fill="var(--gold)" text-anchor="middle" stroke="light-dark(#fff,#0c2737)" stroke-width="3" paint-order="stroke">Your shell</text>`; }
    svg.innerHTML = g;
  }
  window.BLMap = { draw, TEAMS, BASES, brg, land, W, H };
})();
