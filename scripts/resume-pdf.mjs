import { chromium } from '@playwright/test';
import { writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

// Print the same Vue template and @page rules as Ctrl+P. During a build,
// Chromium sees only files in the output directory, never a public server.
async function printResume(origin, dir) {
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({ javaScriptEnabled: !dir });
    await page.route('**/*', route => {
      const url = new URL(route.request().url());
      if (url.origin !== origin) return route.abort();
      if (!dir) return route.continue();
      const path = url.pathname === '/resume' ? 'resume/index.html' : url.pathname.slice(1);
      return route.fulfill({ path: fileURLToPath(new URL(path, dir)) });
    });
    await page.emulateMedia({ media: 'print' });
    await page.goto(origin + '/resume');
    await page.locator('.print-footer').waitFor({ state: 'visible' });
    await page.evaluate(() => Promise.all([document.fonts.ready,
      ...Array.from(document.querySelectorAll('.print-resume img'), img => img.decode()),
    ]));
    const pdf = await page.pdf({ format: 'A4', preferCSSPageSize: true, printBackground: true });
    if (pdf.toString('latin1').match(/\/Type\s*\/Page\b/g)?.length !== 1) {
      throw new Error('Expected a single A4 resume page');
    }
    return pdf;
  } finally {
    await browser.close();
  }
}

export default {
  name: 'resume-pdf',
  hooks: {
    async 'astro:build:done'({ dir }) {
      const origin = new URL(process.env.SITE_URL || 'https://42tr.cn').origin;
      await writeFile(new URL('resume.pdf', dir), await printResume(origin, dir));
    },
    'astro:server:setup'({ server }) {
      // Dev has no dist directory. Share a single print job across requests.
      let pending;
      server.middlewares.use('/resume.pdf', async (_req, res, next) => {
        try {
          const { port, address } = server.httpServer.address();
          const host = address === '::1' ? '[::1]' : '127.0.0.1';
          pending ??= printResume('http://' + host + ':' + port).finally(() => { pending = null; });
          res.setHeader('Content-Type', 'application/pdf');
          res.setHeader('Cache-Control', 'no-store');
          res.end(await pending);
        } catch (error) {
          next(error);
        }
      });
    },
  },
};
