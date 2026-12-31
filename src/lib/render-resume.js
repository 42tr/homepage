import { getDocument, GlobalWorkerOptions, TextLayer } from 'pdfjs-dist';
import worker from 'pdfjs-dist/build/pdf.worker.min.mjs?url';

GlobalWorkerOptions.workerSrc = worker;

export async function renderResume(url) {
  const task = getDocument({ url, isEvalSupported: false });
  try {
    const doc = await task.promise;
    const page = await doc.getPage(1);
    const viewport = page.getViewport({ scale: 96 / 72 });
    // A single high-resolution raster keeps zoom instant and bounds memory on phones.
    const canvas = document.createElement('canvas');
    const scale = 2.5;
    canvas.width = Math.ceil(viewport.width * scale);
    canvas.height = Math.ceil(viewport.height * scale);
    canvas.setAttribute('aria-hidden', 'true');
    const text = document.createElement('div');
    text.className = 'textLayer';
    text.style.setProperty('--total-scale-factor', viewport.scale);
    const layer = new TextLayer({ container: text, viewport, textContentSource: page.streamTextContent() });
    await Promise.all([
      page.render({ canvas, viewport, transform: [scale, 0, 0, scale, 0, 0] }).promise,
      layer.render(),
    ]);
    return { canvas, text, width: viewport.width, height: viewport.height };
  } finally {
    await task.destroy();
  }
}
