import { test, expect } from '@playwright/test';

test('home content is visible without JavaScript', async ({ browser, baseURL }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto(baseURL);
  await expect(page.locator('h1')).toContainText('42tr');
  await expect(page.locator('.leetcode-card')).toContainText('已解答');
  await expect(page.locator('#skill-details')).toContainText('Rust');
  await context.close();
});

test('clock updates and skills render without framework hydration', async ({ page }) => {
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/');
  await expect(page.locator('.clock-card .time')).toHaveText(/\d{2}:\d{2}:\d{2}/);
  const before = await page.locator('.clock-card .time').textContent();
  await expect(page.locator('.clock-card .time')).not.toHaveText(before, { timeout: 3000 });
  await expect(page.locator('#skill-details')).toBeVisible();
  await expect(page.locator('#skill-details')).toContainText('Rust');
  expect(await page.locator('astro-island').count()).toBe(0);
  expect(errors).toEqual([]);
});

const snapshot = {
  user_slug: 'U72xhfFR3l', updated_at: '2026-10-02T00:00:00.000Z', site_ranking: 1, rating: 2000,
  global_ranking: 7, global_total_participants: 70, local_ranking: 3, local_total_participants: 30,
  submission_calendar: '{"1":2}', question_total: 200, question_solved: 100,
};

test('leetcode card adopts the backend snapshot', async ({ page }) => {
  await page.route('**/api/leetcode', (route) => route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(snapshot) }));
  await page.goto('/');
  const card = page.locator('.leetcode-card');
  await expect(card.locator('[data-leetcode="rating"]')).toHaveText('2000');
  await expect(card.locator('[data-leetcode="global_ranking"]')).toHaveText('7');
  await expect(card.locator('[data-leetcode="local_total_participants"]')).toHaveText('30');
  await expect(card.locator('[data-leetcode="questions"]')).toHaveText('100 / 200');
  expect(await card.locator('[data-leetcode-fill]').evaluate((fill) => fill.style.width)).toBe('50%');
  expect(await card.locator('[data-leetcode-ring]').getAttribute('stroke-dasharray')).toMatch(/^217\.8/);
});

test('leetcode card rejects an invalid backend snapshot', async ({ page }) => {
  await page.route('**/api/leetcode', (route) => route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ ...snapshot, question_total: 0 }) }));
  await page.goto('/');
  await expect(page.locator('.leetcode-card [data-leetcode="questions"]')).not.toHaveText('100 / 200');
});

test('leetcode card keeps build-time data when the backend is unavailable', async ({ page }) => {
  await page.route('**/api/leetcode', (route) => route.abort());
  await page.goto('/');
  const card = page.locator('.leetcode-card');
  await expect(card).toContainText('已解答');
  await expect(card.locator('[data-leetcode="rating"]')).toHaveText(/^\d+$/);
  await expect(card.locator('[data-leetcode="questions"]')).toHaveText(/^\d+ \/ \d+$/);
});

test('tablet layouts keep LeetCode labels and numbers on one line without clipping', async ({ page }) => {
  await page.route('**/api/leetcode', (route) => route.abort());
  await page.goto('/');
  const card = page.locator('.leetcode-card');
  for (const width of [768, 820, 960, 961, 1024]) {
    await page.setViewportSize({ width, height: 1024 });
    await expect.poll(() => card.evaluate((el) => {
      const rows = [...el.querySelectorAll('.card-header, .stat-item')];
      const range = document.createRange();
      return rows.filter((row) => {
        if (row.scrollWidth > row.clientWidth + 1) return true;
        // The label, numerator and denominator must share a line, even if they use different font sizes.
        const labels = [...row.querySelectorAll('.card-title, .label, .value, .solve-text')];
        const rects = labels.flatMap((text) => {
          range.selectNodeContents(text);
          return [...range.getClientRects()];
        });
        return !rects.length || Math.max(...rects.map((r) => r.top)) >= Math.min(...rects.map((r) => r.bottom));
      }).map((row) => row.innerText);
    }), { message: `LeetCode contents at ${width}px` }).toEqual([]);
  }
});

test('resume print button works and PDF uses one A4 page', async ({ page }) => {
  await page.goto('/resume');
  await page.evaluate(() => { window.print = () => { window.printCalled = true; }; });
  await page.locator('[data-print-resume]').click();
  expect(await page.evaluate(() => window.printCalled)).toBe(true);
  await page.emulateMedia({ media: 'print' });
  await expect(page.locator('.print-resume')).toBeVisible();
  await expect(page.locator('.print-footer')).toBeVisible();
  await expect(page.locator('.print-job')).toHaveCount(await page.locator('.experience').count());
  const pdf = await page.pdf({ format: 'A4', printBackground: true, preferCSSPageSize: true });
  // The page tree's Count records physical PDF pages.
  const pageCount = pdf.toString('latin1').match(/\/Type\s*\/Pages[\s\S]*?\/Count\s+(\d+)\b/)?.[1];
  expect(pageCount).toBe('1');
});

for (const width of [390, 1440]) {
  test(`pages fit a ${width}px viewport`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    for (const path of ['/', '/resume', '/blog', '/blog/posts/post-56']) {
      await page.goto(path);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), path).toBe(true);
      expect(await page.locator('img').evaluateAll((images) => images.filter((image) => image.complete && !image.naturalWidth).map((image) => image.src)), path).toEqual([]);
    }
  });
}

test('mobile archive shows the first date and next title above the fold', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/blog');
  await expect(page.locator('.post-date').first()).toBeInViewport({ ratio: 1 });
  await expect(page.locator('.post-title').nth(1)).toBeInViewport();
});

test('article navigation works before the text without JavaScript and stays in the desktop sidebar', async ({ browser, baseURL }) => {
  const page = await browser.newPage({ baseURL, javaScriptEnabled: false, viewport: { width: 390, height: 844 } });
  try {
    await page.goto('/blog/posts/post-56');
    const summary = page.locator('.mobile-toc summary');
    const links = page.locator('.mobile-toc a');
    await expect(summary).toBeInViewport();
    await expect(page.locator('.detail-aside')).toBeHidden();
    await expect(links.first()).toBeHidden();
    await summary.press('Enter');
    await expect(links.first()).toBeVisible();
    const target = await links.nth(1).getAttribute('href');
    await links.nth(1).click();
    await expect(page.locator(target)).toBeInViewport();
    await page.setViewportSize({ width: 1440, height: 900 });
    await expect(summary).toBeHidden();
    await expect(page.locator('.detail-aside a').nth(1)).toHaveAttribute('href', target);
    await expect(page.locator('.detail-aside')).toBeVisible();
  } finally {
    await page.close();
  }
});

test('blog lists and article pages show live reading counts', async ({ page }) => {
  await page.goto('/blog');
  const listingCounter = page.locator('[data-blog-views="post-56"]');
  await expect(listingCounter).toBeVisible();
  await expect(listingCounter).toHaveText(/[\d,]+ 次浏览/);
  await page.goto('/blog/posts/post-56');
  await expect(page.locator('.detail-views')).toBeVisible();
  await expect(page.locator('.detail-views')).toHaveText(/[\d,]+ 次浏览/);
});

test('blog content stays readable if the counter is unavailable', async ({ page }) => {
  await page.route('**/api/blog/views', (route) => route.abort());
  await page.goto('/blog/posts/post-56');
  await expect(page.locator('.detail-title')).toBeVisible();
  await expect(page.locator('.markdown-body')).toBeVisible();
  await expect(page.locator('.detail-views')).toBeHidden();
});
