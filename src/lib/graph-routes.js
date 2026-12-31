// Route in CSS pixels, independent of the device pixel ratio. The grid only
// lives during a layout pass. Visible paths end at the true marker centres.
export function createRouter(rect, nodes, panel, overview) {
  const step = 4;
  const pad = 19;
  const cols = Math.ceil((rect.width + 2 * pad) / step) + 1;
  const rows = Math.ceil((rect.height + 2 * pad) / step) + 1;
  const size = cols * rows;
  const cell = value => Math.round((value + pad) / step);
  const index = (x, y) => cell(y) * cols + cell(x);
  const point = i => ({ x: (i % cols) * step - pad, y: Math.floor(i / cols) * step - pad });
  const solid = new Int16Array(size);
  const used = new Uint8Array(size);
  const previous = new Int32Array(size);
  const costs = new Uint32Array(size);
  const directions = [1, -1, cols, -cols, cols + 1, cols - 1, 1 - cols, -1 - cols];
  const anchors = new Map();

  // Positive cells are traversable only by wires belonging to that marker.
  // Labels stay protected even when their own node is selected.
  function block(box, margin, owner = -1) {
    const x1 = Math.max(0, cell(box.left - rect.left - margin));
    const x2 = Math.min(cols, cell(box.right - rect.left + margin) + 1);
    const y1 = Math.max(0, cell(box.top - rect.top - margin));
    const y2 = Math.min(rows - 1, cell(box.bottom - rect.top + margin));
    for (let y = y1; y <= y2; y++) solid.fill(owner, y * cols + x1, y * cols + x2);
  }

  for (const [id, button] of nodes) {
    const marker = button.querySelector('.marker') || button;
    const box = marker.getBoundingClientRect();
    const port = { x: box.left + box.width / 2 - rect.left, y: box.top + box.height / 2 - rect.top,
      owner: anchors.size + 1, radius: box.width / 2 };
    // Let the spokes fan out at category icons before reserving lanes.
    port.clearance = port.radius + (overview && button.matches('.category:not(.featured)') ? 24 : 5);
    anchors.set(id, port);
    block(box, 6, port.owner);
  }
  for (const node of nodes.values()) {
    for (const label of node.querySelectorAll('.node-label, .solve')) block(label.getBoundingClientRect(), 2);
  }
  // Keep every wire clear of the caption, its icon and the close button.
  if (!panel.hidden) block(panel.querySelector('.readout').getBoundingClientRect(), 5);
  // Rounding a padded label to the 4px grid can cover the neighbouring
  // marker's last cell. Its physical centre is always a valid endpoint.
  for (const port of anchors.values()) solid[index(port.x, port.y)] = port.owner;

  // This border keeps neighboring cells on the same grid.
  solid.fill(-1, 0, cols);
  solid.fill(-1, size - cols);
  for (let y = 1; y < rows; y++) solid[y * cols - 1] = solid[y * cols] = -1;

  const distance = (a, b) => Math.hypot(b.x - a.x, b.y - a.y);
  const mix = (a, b, t) => ({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t });
  const coords = p => p.x + ',' + p.y;

  function route(a, b) {
    const start = index(a.x, a.y);
    const end = index(b.x, b.y);
    function open(i) {
      return !solid[i] || solid[i] === a.owner || solid[i] === b.owner;
    }
    function clear(i) {
      return open(i) && !used[i];
    }
    function visible(p, q, control, reserve = false) {
      const n = Math.ceil((control ? distance(p, control) + distance(control, q) : distance(p, q)) / 2);
      for (let i = 1; i < n; i++) {
        const t = i / n;
        const v = control ? mix(mix(p, control, t), mix(control, q, t), t) : mix(p, q, t);
        const k = index(v.x, v.y);
        if (reserve) {
          // Leave room for the other short spokes to fan out at a shared hub.
          if (distance(v, a) < a.clearance || distance(v, b) < b.clearance) continue;
          used[k] = 2;
          for (const d of directions) used[k + d] ||= 1;
        } else if (!clear(k)) return false;
      }
      return true;
    }
    // Most edges have direct line of sight. For blocked ones, find a corridor
    // and discard intermediate grid points as soon as a longer segment fits.
    function corridor() {
      // A* with integer buckets. Required paths prefer a detour over crossing
      // another wire, but keep the connection if no clear lane is available.
      const buckets = [];
      const gx = end % cols, gy = Math.floor(end / cols);
      costs.fill(0xffffffff);
      costs[start] = 0;
      buckets[0] = [start];
      let rank = 0;
      while (rank < buckets.length) {
        const k = buckets[rank]?.pop();
        if (!k) { rank++; continue; }
        if (k === end) break;
        for (const d of directions) {
          const i = k + d;
          if (!open(i)) continue;
          const cost = costs[k] + (Math.abs(d) === 1 || Math.abs(d) === cols ? 5 : 7)
            + used[i] * 12;
          if (costs[i] <= cost) continue;
          costs[i] = cost;
          previous[i] = k;
          const x = Math.abs(i % cols - gx), y = Math.abs(Math.floor(i / cols) - gy);
          const priority = cost + 5 * Math.max(x, y) + 2 * Math.min(x, y);
          (buckets[priority] ??= []).push(i);
        }
      }
      if (costs[end] === 0xffffffff) return null;
      const path = [b];
      for (let i = previous[end]; i !== start; i = previous[i]) path.push(point(i));
      path.push(a);
      const corners = [a];
      for (let i = path.length - 1; i > 0;) {
        let j = 0;
        while (j < i - 1 && !visible(path[i], path[j])) j++;
        corners.push(path[j]);
        i = j;
      }
      return corners;
    }
    let d = 'M' + coords(a);
    let last = a;
    function append(p, control) {
      visible(last, p, control, true);
      d += (control ? 'Q' + coords(control) + ' ' : 'L') + coords(p);
      last = p;
    }
    // Favor a single uninterrupted arc over a chain of turns.
    const mid = mix(a, b, .5);
    const len = distance(a, b);
    for (const offset of [-.08, 0, .22, -.22, .4, -.4, .65, -.65]) {
      const amount = offset * Math.min(1, 210 / len);
      const control = { x: mid.x - (b.y - a.y) * amount, y: mid.y + (b.x - a.x) * amount };
      if (visible(a, b, control)) {
        append(b, control);
        return d;
      }
    }
    const corners = corridor();
    if (!corners) return;
    for (let i = 1; i < corners.length - 1; i++) {
      const turn = corners[i];
      const next = corners[i + 1];
      let radius = Math.min(28, distance(turn, last) * .5, distance(turn, next) * .5);
      let entry, exit;
      do {
        entry = mix(turn, last, radius / distance(turn, last));
        exit = mix(turn, next, radius / distance(turn, next));
        radius /= 2;
      } while (radius > 1 && !visible(entry, exit, turn));
      append(entry);
      append(exit, turn);
    }
    append(b);
    return d;
  }
  return { anchors, route };
}
