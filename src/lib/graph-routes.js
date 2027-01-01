// Keep only the wire occupancy grid between layout passes. Floating names
// can then avoid paths without moving them or sampling the SVG on hover.
function wireTest(used, cols, step, pad) {
  const cell = value => Math.round((value + pad) / step);
  return (x, y, width, height) => {
    const right = cell(x + width), bottom = cell(y + height);
    for (let j = cell(y); j <= bottom; j++) {
      for (let i = cell(x); i <= right; i++) {
        if (used[j * cols + i] === 2) return true;
      }
    }
    return false;
  };
}

// Route in CSS pixels, independent of the device pixel ratio.
export function createRouter(rect, nodes, panel, overview, portrait) {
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
  const buffer = [cols + 1, cols - 1, 1 - cols, -1 - cols].map(d => d * 2);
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
    port.clearance = port.radius + (button.matches('.category:not(.featured), .person') ? 17 : 5);
    anchors.set(id, port);
    block(box, 6, port.owner);
  }
  for (const node of nodes.values()) {
    // Floating brand names follow the pointer/focus without rerouting wires.
    if (node.classList.contains('marked')) continue;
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

  const nameplate = nodes.get('me').querySelector('.node-label').getBoundingClientRect();
  function route(a, b, kind) {
    // On steep downward links, exit the portrait at the sides of its
    // nameplate instead of turning sharply around it below the avatar.
    if (kind !== 'expertise' && a === anchors.get('me') && b.y - a.y > Math.abs(b.x - a.x) * 1.4) {
      a = { ...a, x: a.x + Math.sign(b.x - a.x) * a.radius * .98,
        y: a.y + a.radius * .16, clearance: 9 };
    }
    const end = index(b.x, b.y);
    function open(i) {
      return !solid[i] || solid[i] === a.owner || solid[i] === b.owner;
    }
    // Leave space to round bends, but allow narrow gaps when needed.
    function penalty(i) {
      return used[i] * (overview ? 12 : 32) + (buffer.some(d => !open(i + d)) ? 3 : 0);
    }
    function visible(p, q, control, reserve = false, budget) {
      const n = Math.ceil((control ? distance(p, control) + distance(control, q) : distance(p, q)) / 2);
      let lastCell;
      for (let i = 1; i < n; i++) {
        const t = i / n;
        const v = control ? mix(mix(p, control, t), mix(control, q, t), t) : mix(p, q, t);
        const k = index(v.x, v.y);
        if (reserve) {
          // Leave room for the other short spokes to fan out at a shared hub.
          if (distance(v, a) < a.clearance || distance(v, b) < b.clearance) continue;
          used[k] = 2;
          for (const d of directions) used[k + d] ||= 1;
        } else {
          if (!open(k)) return false;
          if (budget === undefined && used[k]) return false;
          if (budget !== undefined && lastCell !== k && (budget -= penalty(k)) < 0) return false;
        }
        lastCell = k;
      }
      return true;
    }
    // Most edges have direct line of sight. For blocked ones, find a corridor
    // and discard intermediate grid points as soon as a longer segment fits.
    function corridor() {
      const start = index(a.x, a.y);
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
            + penalty(i) + (k !== start && k - previous[k] !== d ? 3 : 0);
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
      // A necessary crossing should not turn into a 4px staircase. Allow
      // shortcuts the same wire cost as the corridor, never through labels.
      const budget = [0];
      for (let i = 1; i < path.length; i++) budget.push(budget[i - 1] + penalty(index(path[i].x, path[i].y)));
      const corners = [a];
      for (let i = path.length - 1; i > 0;) {
        let j = 0;
        while (j < i - 1 && !visible(path[i], path[j], null, false, budget[i] - budget[j])) j++;
        corners.push(path[j]);
        i = j;
      }
      // Straighten short doglegs introduced by the clearance margin.
      for (let i = corners.length - 2; i > 0; i--) {
        if (visible(corners[i - 1], corners[i + 1])) corners.splice(i, 1);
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
    // Six independent person-to-category paths share the same stem. On
    // phones bend into the left gutter in the gap above the first cluster.
    if (kind === 'expertise') {
      last = { x: a.x, y: nameplate.bottom - rect.top };
      d = 'M' + coords(last);
      const x = portrait ? 4 : a.x;
      if (portrait) {
        const y = anchors.get('rust').y - 47;
        append({ x: a.x, y: y - 40 });
        append({ x: a.x - 40, y }, { x: a.x, y });
        append({ x: x + 40, y });
        append({ x, y: y + 40 }, { x, y });
      }
      append({ x, y: b.y - (portrait ? 35 : 100) });
      append(b, { x, y: b.y });
      return d;
    }
    // On phones a project's remote technologies share a single outer
    // stem. Peel off toward each destination, outside the employment row.
    if (kind === 'project') {
      const x = a.x < rect.width / 2 ? -14 : rect.width + 14;
      const turn = { x, y: a.y };
      const elbow = { x, y: a.y + 58 };
      const fork = { x, y: b.y - Math.max(66, Math.abs(b.x - x) * .7) };
      if (fork.y > elbow.y && visible(a, elbow, turn, false, Infinity) && visible(elbow, fork, null, false, Infinity)) {
        d += 'Q' + coords(turn) + ' ' + coords(elbow) + 'L' + coords(fork);
        a = { ...fork, owner: a.owner, clearance: 0 };
        last = a;
        const intoBranch = { x, y: b.y };
        if (visible(a, b, intoBranch)) {
          append(b, intoBranch);
          return d;
        }
      }
    }
    // Short spokes start straight. Longer connections get a gentle bow.
    const mid = mix(a, b, .5);
    const len = distance(a, b);
    // Keep a slight bow for the vertical university link's animated pulse.
    const verticalPulse = a === anchors.get('me') && a.x === b.x;
    if ((kind === 'category' || len < 145) && !verticalPulse && visible(a, b)) {
      append(b);
      return d;
    }
    for (const offset of [-.06, .06, 0, .14, -.14, .23, -.23, .34, -.34, .47, -.47]) {
      const amount = offset * Math.min(1, 730 / len);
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
      let radius = Math.min(84, distance(turn, corners[i - 1]) * .48, distance(turn, next) * .48);
      let entry, exit;
      do {
        entry = mix(turn, last, radius / distance(turn, last));
        exit = mix(turn, next, radius / distance(turn, next));
        radius *= .7;
      } while (radius > 1 && !visible(entry, exit, turn));
      append(entry);
      append(exit, turn);
    }
    append(b);
    return d;
  }
  return { anchors, route, crossesWire: wireTest(used, cols, step, pad) };
}
