export function setupPreview(dialog, trigger) {
  const stage = dialog.querySelector('.stage');
  const paper = dialog.querySelector('.paper');
  const notice = dialog.querySelector('.notice');
  const status = dialog.querySelector('[role="status"]');
  const download = dialog.querySelector('a');
  const pdfUrl = download.href;
  const retry = dialog.querySelector('[data-retry]');
  const smaller = dialog.querySelector('[data-out]');
  const larger = dialog.querySelector('[data-in]');
  const fit = dialog.querySelector('[data-fit]');
  const percentage = dialog.querySelector('output');
  let page, pending, zoom;
  let minimum = 1;
  const levels = [.5, .75, 1, 1.25, 1.5, 1.75, 2];

  function resize(requested) {
    if (!dialog.open || !page) return;
    const inset = parseFloat(getComputedStyle(stage).padding) * 2;
    minimum = Math.min(1, (stage.clientWidth - inset) / page.width, (stage.clientHeight - inset) / page.height);
    const next = Math.max(minimum, Math.min(2, requested || minimum));
    // Preserve the part being read when zooming an already scrollable page.
    const offset = (pos, size) => pos ? (pos + size / 2) * next / zoom - size / 2 : 0;
    const left = offset(stage.scrollLeft, stage.clientWidth);
    const top = offset(stage.scrollTop, stage.clientHeight);
    zoom = next;
    paper.style.width = page.width * zoom + 'px';
    paper.style.height = page.height * zoom + 'px';
    page.text.style.transform = 'scale(' + zoom + ')';
    stage.scrollTo(left, top);
    percentage.value = Math.round(zoom * 100) + '%';
    fit.disabled = smaller.disabled = zoom === minimum;
    larger.disabled = zoom === 2;
  }

  async function load() {
    retry.hidden = true;
    status.textContent = '正在加载 PDF…';
    try {
      // One response feeds both the viewer and the download, including on
      // browsers with no PDF plug-in. Keep it for reopening this dialog.
      if (download.href === pdfUrl) {
        const response = await fetch(pdfUrl);
        if (!response.ok) throw new Error('PDF unavailable');
        const file = await response.blob();
        if (await file.slice(0, 5).text() !== '%PDF-') throw new Error('Invalid PDF');
        download.href = URL.createObjectURL(file);
      }
      const { renderResume } = await import('./render-resume.js');
      page = await renderResume(download.href);
      paper.replaceChildren(page.canvas, page.text);
      notice.hidden = true;
      paper.hidden = false;
      resize();
    } catch {
      if (download.href !== pdfUrl) URL.revokeObjectURL(download.href);
      download.href = pdfUrl;
      status.textContent = '暂时无法预览，请重试或使用打印。';
      retry.hidden = false;
    } finally {
      pending = false;
    }
  }

  function show() {
    if (page) resize();
    else if (!pending) {
      pending = true;
      load();
    }
  }
  trigger.addEventListener('click', () => {
    if (typeof dialog.showModal !== 'function') {
      window.location.assign(pdfUrl);
      return;
    }
    dialog.showModal();
    show();
  });
  dialog.addEventListener('close', () => trigger.focus({ preventScroll: true }));
  retry.addEventListener('click', show);
  fit.addEventListener('click', () => resize());
  smaller.addEventListener('click', () => resize(levels.findLast(value => value < zoom && value > minimum + .08)));
  larger.addEventListener('click', () => resize(levels.find(value => value > zoom + .08)));
  dialog.querySelector('[data-print]').addEventListener('click', () => window.print());
  new ResizeObserver(() => resize()).observe(stage);
}
