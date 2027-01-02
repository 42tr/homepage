import { createRouter } from './graph-routes.js';

// Prefer a nearby open side. On narrow screens slide the caption along that
// side before giving up the space between neighbouring touch targets.
function placeName(atlas, button, crossesWire) {
  const origin = atlas.getBoundingClientRect();
  const label = button.querySelector('.node-label');
  const box = button.getBoundingClientRect();
  const { width, height } = label.getBoundingClientRect();
  const obstacles = [...atlas.querySelectorAll('.node, .node:not(.marked) .node-label, .solve, .readout')]
    .filter(other => other !== button)
    .map(other => other.getBoundingClientRect())
    .filter(r => r.width && r.bottom > box.top - height - 14 && r.top < box.bottom + height + 14);
  const x = (box.left + box.right - width) / 2;
  const y = (box.top + box.bottom - height) / 2;
  const clamp = left => Math.max(5, Math.min(left, innerWidth - width - 5));
  // Leave room for the keyboard outline. The mouse can use the outer
  // three pixels of the 44px hit target without covering the glyph.
  const gaps = button.matches(':focus-visible') ? [8, 2, -3, 14] : [-3, 2, 8, 14];
  let fallback;
  function findSpace() {
    for (const gap of gaps) {
      for (const shift of [0, -.16, .16, -.33, .33, -.5, .5, -.65, .65]) {
        const left = clamp(x + shift * width);
        const sides = [[left, box.top - height - gap], [left, box.bottom + gap],
          [box.right + gap, y + shift * height], [box.left - width - gap, y + shift * height]];
        for (const [px, py] of sides) {
          if (px !== clamp(px) || py < 3 || py + height > innerHeight - 3) continue;
          if (obstacles.some(r => r.left < px + width && r.right > px && r.top < py + height && r.bottom > py)) continue;
          if (!crossesWire(px - origin.x, py - origin.y, width, height)) return [px, py];
          fallback ??= [px, py];
        }
      }
    }
    return fallback || [clamp(x), box.top > height ? box.top - height : box.bottom];
  }
  const [px, py] = findSpace();
  label.style.setProperty('--tip-x', px - box.left + 'px');
  label.style.setProperty('--tip-y', py - box.top + 'px');
}

export function setupGraph(graph) {
  const atlas = graph.querySelector('.atlas');
  const panel = graph.querySelector('#graph-panel');
  const fact = panel.querySelector('.fact');
  const articles = panel.querySelectorAll('[data-article]');
  const sources = panel.querySelectorAll('[data-source]');
  const referrals = document.querySelectorAll('[data-explore]');
  const related = panel.querySelector('.related');
  const nodes = new Map([...atlas.querySelectorAll('[data-node]')].map(el => [el.dataset.node, el]));
  const works = id => nodes.get(id).classList.contains('project');
  const edges = [...atlas.querySelectorAll('[data-edge]')].map(el => {
    const [from, to] = el.dataset.edge.split(' ');
    const kind = el.dataset.kind;
    const trunk = el.classList.contains('principal') || kind === 'work' || kind === 'domain';
    return { el, from, to, kind, trunk, overview: el.dataset.overview, detail: el.dataset.info };
  });
  const label = id => nodes.get(id).dataset.label;
  const portrait = matchMedia('(max-width: 760px)');
  let active;
  let preview;
  let cursor = nodes.get('me');
  let order;
  let named;
  let crossesWire;

  function showName(button) {
    named?.classList.remove('show-name');
    named = button?.classList.contains('marked') && button.dataset.node !== active ? button : null;
    if (named) {
      named.classList.add('show-name');
      placeName(atlas, named, crossesWire);
    }
  }

  function draw() {
    const rect = atlas.getBoundingClientRect();
    const focus = active || preview;
    const router = createRouter(rect, nodes, panel, !focus, portrait.matches);
    const { anchors, route } = router;
    crossesWire = router.crossesWire;
    order = [...nodes.keys()].sort((a, b) => anchors.get(a).y - anchors.get(b).y);
    atlas.classList.toggle('previewing', !!preview && !active);
    // Route nearby neighbors before long connections can crowd their ports.
    const length = ({ from, to }) => {
      const a = anchors.get(from), b = anchors.get(to);
      return Math.hypot(b.x - a.x, b.y - a.y);
    };
    const ordered = focus ? [...edges].sort((a, b) => Number(b.trunk) - Number(a.trunk) || length(a) - length(b)) : edges;
    const side = portrait.matches && focus && works(focus);
    for (const { el, from, to, overview, kind } of ordered) {
      const a = anchors.get(from);
      const b = anchors.get(to);
      const neighbor = from === focus || to === focus;
      // Route every visible branch, regardless of its screen length.
      const visible = focus ? neighbor : overview;
      const path = visible && (side && kind === 'practice'
        ? route(anchors.get(focus), from === focus ? b : a, 'project') : route(a, b, kind));
      el.classList.toggle('peek', !active && neighbor);
      el.classList.toggle('remote', Math.abs(b.y - a.y) > (portrait.matches ? 265 : 400));
      const d = path || `M${a.x},${a.y}L${b.x},${b.y}`;
      for (const segment of el.children) segment.setAttribute('d', d);
    }
  }

  function reserveCaptionSpace() {
    if (!active) return;
    // The flex row already fits the wrapped readout. Its next visual band
    // can have absolute targets and labels extending above the band itself.
    const below = panel.hasAttribute('data-above') ? panel.previousElementSibling : panel.nextElementSibling;
    let overhang = 0;
    if (portrait.matches && below) {
      const top = below.getBoundingClientRect().top;
      for (const el of below.querySelectorAll('.node, .marker, .node:not(.marked) .node-label, .solve')) {
        const box = el.getBoundingClientRect();
        if (box.width) overhang = Math.max(overhang, top - box.top);
      }
    }
    panel.style.marginBottom = overhang ? Math.ceil(overhang) + 'px' : '';
  }

  function placeCaption() {
    if (active) {
      const selected = nodes.get(active);
      // Keep the hub intact and captions close to the upper branches, even on
      // short phones. The links still follow the selected band in tab order.
      const row = Number(selected.style.getPropertyValue('--row'));
      const mobile = portrait.matches;
      const band = node => mobile ? Number(node.closest('.band').dataset.band)
        : Number(node.style.getPropertyValue('--row')) / 2 - 1;
      const y = parseFloat(selected.style.getPropertyValue(mobile ? '--v' : '--y'));
      // Avoid inserting a wide readout between adjacent bands that share
      // a link (e.g. Rust and Qdrant). Prefer protecting shorter spans.
      let balance = 0;
      const here = band(selected);
      for (const other of atlas.querySelectorAll('.near')) {
        const offset = band(other) - here;
        if (offset) balance += 1 / offset;
      }
      let above = (mobile || here === 0) && (active === 'me' || y < 50);
      if (balance && !(mobile && here === 0)) above = balance > 0;
      panel.style.setProperty('--pin', selected.style.getPropertyValue(portrait.matches ? '--u' : '--x'));
      panel.toggleAttribute('data-above', above);
      panel.style.gridRow = above ? row - 1 : row + 1;
      selected.closest('.band').after(panel);
      reserveCaptionSpace();
    }
    draw();
  }

  function setCursor(button) {
    cursor.tabIndex = -1;
    cursor = button;
    cursor.tabIndex = 0;
  }

  const personalLink = edge => !['practice', 'category', 'tech'].includes(edge.kind);

  function select(id, center = false) {
    showName(null);
    const previous = active;
    preview = null;
    active = id;
    const selected = nodes.get(id);
    const anchor = selected || nodes.get(previous);
    const oldTop = anchor?.getBoundingClientRect().top;
    const neighbors = new Map();
    for (const edge of edges) {
      const other = edge.from === id ? edge.to : edge.to === id ? edge.from : null;
      edge.el.classList.toggle('lit', !!other);
      if (other) neighbors.set(other, edge);
    }
    atlas.classList.toggle('selected', !!id);
    for (const [key, button] of nodes) {
      button.setAttribute('aria-pressed', String(id === key));
      button.classList.toggle('near', neighbors.has(key));
      button.classList.toggle('dim', !!id && id !== key && !neighbors.has(key));
      const detail = neighbors.get(key)?.detail;
      const attribute = button.classList.contains('marked') ? 'aria-description' : 'title';
      if (detail) button.setAttribute(attribute, detail);
      else button.removeAttribute(attribute);
    }
    for (const link of referrals) {
      if (link.dataset.explore === id) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    }
    panel.hidden = !selected;
    if (!selected) {
      panel.style.marginBottom = '';
      draw();
      if (anchor) window.scrollBy({ top: anchor.getBoundingClientRect().top - oldTop, behavior: 'instant' });
      return;
    }
    setCursor(selected);
    const links = [...neighbors].filter(([, edge]) => edge.detail);
    const relation = links.find(([key]) => key === previous) || links.find(([, edge]) => edge.kind === 'tech') || links[0];
    panel.dataset.for = id;
    panel.style.setProperty('--accent', getComputedStyle(selected).getPropertyValue('--ink'));
    const badge = panel.querySelector('.badge');
    const mark = selected.querySelector('.marker > *') || nodes.get(selected.dataset.group)?.querySelector('.marker > *');
    if (mark) {
      const copy = mark.cloneNode(true);
      copy.removeAttribute('id');
      badge.replaceChildren(copy);
    } else {
      badge.textContent = id === 'leetcode' ? '</>' : label(id).slice(0, 1);
    }
    panel.querySelector('.period').textContent = selected.querySelector('.node-label small')?.textContent || '';
    const title = panel.querySelector('strong');
    title.textContent = label(id);
    const wrap = label(id).indexOf('创新研究院');
    if (wrap > 0) title.replaceChildren(label(id).slice(0, wrap), document.createElement('wbr'), label(id).slice(wrap));
    fact.textContent = selected.dataset.note || (relation && !personalLink(relation[1]) ? label(relation[0]) + ' · ' + relation[1].detail : '');
    for (const link of articles) link.hidden = link.dataset.article !== id;
    for (const link of sources) {
      const pair = link.dataset.source.split(' ');
      // Project stack links all cite the same résumé. Show that action once;
      // the named technologies underneath now navigate within the graph.
      link.hidden = works(id) || !pair.includes(id);
      if (!link.hidden) link.textContent = label(pair.find(key => key !== id)) + ' ↗';
    }
    // Offer direct jumps across distant parts of the same map. Technical
    // evidence remains a link to the original article or résumé instead.
    related.replaceChildren();
    const shortcuts = new Map();
    for (const [key, edge] of neighbors) {
      if (personalLink(edge) || edge.kind === 'tech' || edge.kind === 'category' || works(id)) {
        shortcuts.set(key, edge.detail || '技能分类');
      }
      // Preserve the résumé shortcuts without turning a tool into an
      // employer's direct neighbor. Each shortcut names the intervening work.
      if (key === 'me' || !works(key)) continue;
      for (const step of edges) {
        const other = step.from === key ? step.to : step.to === key ? step.from : null;
        if (!other || other === id || other === 'me') continue;
        if ((edge.kind === 'work' && id !== 'me' && ['practice', 'achievement'].includes(step.kind)) ||
            (['practice', 'achievement'].includes(edge.kind) && step.kind === 'work')) {
          shortcuts.set(other, '通过' + label(key) + '关联 · ' + (step.kind === 'work' ? edge.detail : step.detail));
        }
      }
    }
    for (const [key, detail] of shortcuts) {
      if (id === 'me' && neighbors.get(key)?.kind === 'credential') continue;
      const shortcut = document.createElement('a');
      shortcut.href = '#' + key;
      shortcut.dataset.jump = key;
      if (id === 'me' && nodes.get(key).classList.contains('milestone')) shortcut.dataset.affiliation = '';
      shortcut.textContent = label(key) + ' ↝';
      shortcut.title = detail;
      if (key === 'me') related.prepend(shortcut);
      else related.append(shortcut);
    }
    placeCaption();
    // A caption can be a full row below the selected node. Frame both
    // together for remote jumps, especially on short phone screens.
    const buttonBox = selected.getBoundingClientRect();
    const panelBox = panel.getBoundingClientRect();
    const top = Math.min(buttonBox.top, panelBox.top) - 10;
    const bottom = Math.max(buttonBox.bottom, panelBox.bottom) + 10;
    const offset = center ? (top + bottom - innerHeight) / 2 : buttonBox.top - oldTop;
    window.scrollBy({ top: Math.min(top, Math.max(bottom - innerHeight, offset)), behavior: 'instant' });
  }

  for (const node of nodes.values()) {
    node.disabled = false;
    node.tabIndex = node === cursor ? 0 : -1;
    if (node.classList.contains('marked')) {
      node.addEventListener('pointerenter', event => {
        if (event.pointerType === 'mouse') showName(node);
      });
      node.addEventListener('pointerleave', () => {
        if (named === node) showName(null);
      });
    }
  }
  atlas.addEventListener('focusin', event => {
    const button = event.target.closest('[data-node]');
    if (!button) return;
    setCursor(button);
    if (!active && button.matches(':focus-visible')) {
      preview = button.dataset.node;
      draw();
    }
    if (button.matches(':focus-visible')) showName(button);
  });
  atlas.addEventListener('focusout', event => {
    if (event.target === named) showName(null);
    if (!preview || event.relatedTarget?.matches('[data-node]')) return;
    preview = null;
    draw();
  });
  function dismiss() {
    const restore = nodes.get(active);
    restore.focus({ preventScroll: true });
    select(null);
    restore.scrollIntoView({ block: 'nearest' });
  }
  graph.addEventListener('click', event => {
    if (event.target.closest('.close-detail')) return dismiss();
    const button = event.target.closest('[data-node]');
    const link = event.target.closest('a');
    if (link) {
      if (link.dataset.jump) jump(event, link.dataset.jump);
      return;
    }
    // Keep text selectable, but let clicks on empty caption space clear focus.
    if (event.target !== panel && panel.contains(event.target)) return;
    button?.focus({ preventScroll: true });
    const id = button?.dataset.node;
    select(id === active ? null : id);
  });
  graph.addEventListener('keydown', event => {
    if (event.key === 'Escape') showName(null);
    if (event.key === 'Escape' && preview) {
      preview = null;
      draw();
    } else if (event.key === 'Escape' && active) {
      return dismiss();
    }
    if (!event.target.matches('[data-node]') || event.metaKey || event.altKey || event.ctrlKey) return;
    const index = order.indexOf(event.target.dataset.node);
    const keys = { Home: 0, End: order.length - 1, ArrowRight: index + 1, ArrowDown: index + 1,
      ArrowLeft: index - 1, ArrowUp: index - 1 };
    if (!(event.key in keys)) return;
    event.preventDefault();
    nodes.get(order[(keys[event.key] + order.length) % order.length]).focus();
  });
  function jump(event, id) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    select(id, true);
    nodes.get(id).focus({ preventScroll: true });
  }
  for (const link of referrals) {
    link.addEventListener('click', event => jump(event, link.dataset.explore));
  }
  portrait.addEventListener('change', placeCaption);
  window.addEventListener('resize', reserveCaptionSpace);
  const observer = new ResizeObserver(() => {
    draw();
    if (named) placeName(atlas, named, crossesWire);
  });
  observer.observe(atlas);
  new IntersectionObserver(([entry]) => atlas.classList.toggle('running', entry.isIntersecting)).observe(atlas);
  draw();
}
