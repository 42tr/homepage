import { test, expect } from '@playwright/test';
import { readFile } from 'node:fs/promises';

// Snapshot of the pre-atlas skill list. Keep this independent from the runtime inventory.
const originalSkills = {
  '前端开发': ['Vue', 'React', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'NodeJS'],
  '人工智能': ['LLM', 'TTS', 'OCR', 'RAG', 'MCP', 'Skills', 'Agent'],
  '后端开发': ['Postgres', 'MySQL', 'TiDB', 'Doris', 'ElasticSearch', 'Kafka', 'Redis'],
  '运维 / 工具': ['Linux', 'Prometheus', 'Grafana', 'Git', 'Zed', 'Neovim'],
  '基础设施': ['Docker', 'Kubernetes', 'Nginx'],
  '编程语言': ['Rust', 'Python', 'Java', 'C', 'Go'],
  '嵌入式': ['ESP32', '树莓派'],
};

test('home content is visible without JavaScript', async ({ browser, baseURL }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto(baseURL);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('42tr 的个人主页');
  await expect(page.locator('.masthead, .brand, .clock-card')).toHaveCount(0);
  await expect(page.locator('.terminal-switch')).toBeDisabled();
  await expect(page.locator('.signature')).toContainText('42tr');
  await expect(page.locator('.display img')).toHaveCount(0);
  await expect(page.locator('#me img')).toBeVisible();
  await expect(page.locator('.model')).toBeDisabled();
  await expect(page.locator('.model img')).toBeVisible();
  await expect(page.getByAltText('凉宫春日')).toBeVisible();
  await expect(page.getByAltText('DNF 男漫游枪手')).toBeVisible();
  await expect(page.locator('.collection a')).toHaveCount(1);
  await expect(page.locator('[data-screen="笑脸"]')).toBeHidden();
  await expect(page.locator('.social-links a[href="/blog"]')).toBeVisible();
  await expect(page.locator('.leetcode-card')).toContainText('已解答');
  await expect(page.locator('.atlas')).toBeVisible();
  await expect(page.locator('[data-skill]:visible')).toHaveCount(36);
  await expect(page.locator('[data-node]:enabled')).toHaveCount(0);
  for (const name of Object.values(originalSkills).flat()) {
    await expect(page.locator('[data-skill][data-label="' + name + '"]')).toBeVisible();
  }
  await context.close();
});

test('the terminal and four primary links are centered above the graph at every breakpoint', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  const links = page.locator('.social-links a');
  await expect(links).toHaveText(['博客', 'GitHub', '语雀', '简历']);
  expect(await links.evaluateAll(items => items.map(item => item.getAttribute('href')))).toEqual([
    '/blog', 'https://github.com/42tr', 'https://www.yuque.com/42tr/knowledge', '/resume',
  ]);
  for (const [width, height] of [[320, 568], [390, 844], [490, 844], [491, 844], [576, 900], [760, 768], [761, 768], [1024, 720], [1440, 900], [1920, 1080]]) {
    await page.setViewportSize({ width, height });
    await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
    const device = await page.locator('.device').boundingBox();
    const graph = await page.locator('.atlas').boundingBox();
    expect(device.x + device.width / 2).toBeCloseTo(width / 2, 0);
    expect(graph.y).toBeLessThan(height - 100);
    const keys = await links.evaluateAll(items => items.map(item => item.getBoundingClientRect().toJSON()));
    expect(keys[0].top).toBeGreaterThan(device.y + device.height);
    expect(keys[0].bottom).toBeLessThan(graph.y);
    for (const [index, key] of keys.entries()) {
      expect(key.top).toBe(keys[0].top);
      expect(key.left).toBeGreaterThan(keys[index - 1]?.right || 0);
      expect(key.right).toBeLessThan(width);
      expect(key.height).toBeGreaterThanOrEqual(44);
    }
    const obscured = await page.locator('.social-links a,.figure,.signal,.terminal-switch').evaluateAll(elements =>
      elements.filter(el => {
        const r = el.getBoundingClientRect();
        return !el.contains(document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2));
      }).map(el => el.className));
    expect(obscured, 'covered targets at ' + width).toEqual([]);
    const signals = await page.locator('.signal').evaluateAll(items => items.map(el => ({
      ...el.getBoundingClientRect().toJSON(), clipped: el.scrollWidth > el.clientWidth,
    })));
    expect(signals).toHaveLength(4);
    for (const signal of signals) {
      expect(signal.left).toBeGreaterThanOrEqual(0);
      expect(signal.right).toBeLessThanOrEqual(width);
      expect(signal.right <= device.x || signal.left >= device.x + device.width, 'case at ' + width).toBe(true);
      expect(signal.clipped).toBe(false);
      if (width <= 490) expect(signal.height).toBeGreaterThanOrEqual(44);
    }
  }
});

test('clock updates and skills render without framework hydration', async ({ page }) => {
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/');
  const identity = page.locator('.identity-time');
  await expect(identity).toBeVisible();
  await expect(identity).toHaveText(/^\d{2}:\d{2}:\d{2}$/);
  const initial = await identity.textContent();
  await expect(identity).not.toHaveText(initial, { timeout: 3000 });
  for (let i = 0; i < 4; i++) await page.locator('.terminal-switch').click();
  await expect(identity).toBeVisible();
  const restored = await identity.textContent();
  await expect(identity).not.toHaveText(restored, { timeout: 3000 });
  await expect(page.locator('#skill-details')).toBeVisible();
  await expect(page.locator('#skill-details')).toContainText('Rust');
  expect(await page.locator('astro-island').count()).toBe(0);
  expect(errors).toEqual([]);
});

test('home clock and terminal work from the keyboard and restore the screen after link previews', async ({ page }) => {
  await page.goto('/');
  const terminal = page.getByRole('button', { name: '切换小电脑屏幕' });
  await expect(terminal.locator('.signature')).toBeVisible();
  await terminal.press('Enter');
  await expect(terminal.locator('.face')).toBeVisible();
  await terminal.press('Enter');
  const calendar = terminal.locator('.calendar');
  await expect(calendar).toBeVisible();
  await expect(calendar.locator('.day')).toHaveText(/^\d{2}$/);
  await expect(calendar.locator('.weekday')).toHaveText(/^(Mon|Tue|Wed|Thu|Fri|Sat|Sun)$/);
  await expect(calendar.locator('.month')).toHaveText(/^[A-Z][a-z]{2} \d{4}$/);
  await expect(terminal.locator('.display-greeting')).toHaveText(/^(Up late\?|Good (morning|afternoon|evening))$/);
  await expect(terminal.locator('.identity-time')).toBeHidden();
  await expect(terminal).toHaveAttribute('aria-describedby', 'display-status');
  await expect(calendar).not.toContainText(/[\p{Script=Han}:]/u);
  await page.keyboard.press('Shift+Tab');
  await expect(terminal.locator('.link-preview')).toHaveText('Resume');
  await expect(calendar).toBeHidden();
  await page.keyboard.press('Tab');
  await expect(calendar).toBeVisible();
  await terminal.press('Space');
  await expect(terminal.locator('[data-screen="爱心"]')).toBeVisible();
  await page.keyboard.press('Shift+Tab');
  await expect(terminal.locator('.link-preview')).toHaveText('Resume');
  await page.keyboard.press('Tab');
  await expect(terminal.locator('[data-screen="爱心"]')).toBeVisible();
  await page.locator('.social-links a[href="/blog"]').hover();
  await expect(terminal.locator('.link-preview')).toHaveText('Blog');
  await terminal.click();
  await expect(terminal.locator('[data-screen="42tr"]')).toBeVisible();
  await expect(terminal.locator('.identity-time')).toBeVisible();
  await expect(terminal).toHaveAttribute('aria-describedby', 'display-status local-clock');
});

test('the terminal previews links in English and restores the local clock', async ({ page }) => {
  await page.goto('/');
  const links = page.locator('[data-preview]');
  const names = ['Blog', 'GitHub', 'Yuque', 'Resume', 'AI Assistant', 'Knowledge Q&A', 'Embedded', 'LeetCode'];
  await expect(links).toHaveCount(names.length);
  for (const [index, name] of names.entries()) {
    await links.nth(index).hover();
    await expect(page.locator('.display .link-preview')).toHaveText(name);
    await expect(page.locator('.identity-time')).toBeHidden();
    expect(await page.locator('.display').innerText()).not.toMatch(/[\p{Script=Han}:]/u);
  }
  await page.mouse.move(0, 0);
  await expect(page.locator('.link-preview')).toBeHidden();
  await expect(page.locator('.identity-time')).toBeVisible();
});

for (const width of [320, 375, 390, 430, 1440]) {
  test(`the four signal shortcuts preview and select their own graph nodes at ${width}px`, async ({ browser, baseURL }) => {
    const mobile = width < 761;
    const page = await browser.newPage({ baseURL, viewport: { width, height: width === 320 ? 568 : 844 },
      isMobile: mobile, hasTouch: mobile, reducedMotion: 'reduce' });
    const shortcuts = [
      ['assistant', 'AI 助手', 'AI Assistant', '/resume#experience'],
      ['qa', '知识问答', 'Knowledge Q&A', '/resume#experience'],
      ['embedded', '嵌入式', 'Embedded', '/blog/posts/post-56'],
      ['leetcode', 'LeetCode', 'LeetCode', /^https:\/\/leetcode\.cn\/u\/[^/]+\/$/],
    ];
    try {
      await page.goto('/');
      await expect(page.locator('.signal')).toHaveText(shortcuts.map(([, name]) => name));
      await page.locator('.terminal-switch').press('Enter');
      const preview = page.locator('.link-preview');
      for (const [id, name, english, href] of shortcuts) {
        const link = page.locator(`[data-explore="${id}"]`);
        const node = page.locator('#' + id);
        await expect(link).toHaveAccessibleName('在知识图谱中查看 ' + name);
        await expect(link).toHaveAttribute('href', '#' + id);
        await expect(node).toHaveAttribute('data-label', name);
        await page.evaluate(() => scrollTo(0, 0));
        if (mobile) {
          await link.tap();
        } else {
          await link.focus();
          await expect(preview).toHaveText(english);
          const icon = await link.locator('svg').innerHTML();
          expect(await preview.locator('svg').innerHTML()).toBe(icon);
          if (id !== 'leetcode') expect(await node.locator('.marker svg').innerHTML()).toBe(icon);
          await link.press('Enter');
        }
        await expect(preview).toBeHidden();
        await expect(page.locator('.face')).toBeVisible();
        await expect(node).toBeFocused();
        await expect(node).toHaveAttribute('aria-pressed', 'true');
        await expect(node).toBeInViewport();
        await expect(page.locator('.signal[aria-current]')).toHaveText([name]);
        await expect(page.locator('#graph-panel strong')).toHaveText(name);
        // Include the hit areas and the labels positioned outside them.
        const overlaps = await page.locator('.readout').evaluate(panel => {
          const box = panel.getBoundingClientRect();
          const targets = document.querySelectorAll('.node, .node-label, .node .marker, .node .solve');
          return [...targets].filter(el => {
            const r = el.getBoundingClientRect();
            return r.width && r.left < box.right && r.right > box.left &&
              r.top < box.bottom + 8 && r.bottom > box.top - 8;
          }).map(el => el.closest('.node').id);
        });
        expect(overlaps).toEqual([]);
        const action = page.locator(id === 'leetcode'
          ? '#graph-panel [data-article="leetcode"] a'
          : `#graph-panel a[data-article="${id}"]`);
        await expect(action).toHaveAttribute('href', href);
        await expect(action).toBeInViewport();
        if (id === 'embedded') {
          for (const [tech, section] of [['esp32', 1], ['wifi', 4], ['pi', 3], ['wakenet', 7]]) {
            const source = page.locator(`#graph-panel a[data-source="embedded ${tech}"]`);
            await expect(source).toBeVisible();
            await expect(source).toHaveAttribute('href', href + '#section-' + section);
          }
        }
        await page.keyboard.press('Escape');
        await expect(page.locator('#graph-panel')).toBeHidden();
        await expect(page.locator('.signal[aria-current]')).toHaveCount(0);
      }
      for (const id of ['esp32', 'wifi', 'pi', 'wakenet']) {
        await expect(page.locator('#' + id)).toBeEnabled();
      }
    } finally {
      await page.close();
    }
  });
}

test('qualifications expand on request and the motorcycle responds to keyboard input', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('body')).not.toContainText(/机动车驾驶证|准驾|C1D|普通三轮摩托车/);
  const toggle = page.locator('[data-node="nvidia"]');
  const certificate = page.locator('#graph-panel a[href*="nvidia"]');
  await expect(certificate).toBeHidden();
  await toggle.press('Enter');
  await expect(certificate).toBeVisible();
  await page.locator('#exam').press('Space');
  await expect(page.locator('#graph-panel p')).toContainText('系统架构设计师');
  await page.keyboard.press('Escape');
  await expect(certificate).toBeHidden();
  const bike = page.getByRole('button', { name: '摩托车点火' });
  await expect(bike).toHaveAttribute('aria-pressed', 'false');
  await bike.press('Enter');
  await expect(bike).toHaveAttribute('aria-pressed', 'true');
  await expect(bike.locator('.lights')).toHaveCSS('opacity', '1');
  await bike.press('Space');
  await expect(bike.locator('.lights')).toHaveCSS('opacity', '0');
  await page.locator('.footer a[href="#home"]').click();
  await expect(page.locator('.terminal-switch')).toBeInViewport();
});

test('the calendar rolls over locally without a clock and updates while left open', async ({ browser, baseURL }) => {
  const page = await browser.newPage({ baseURL, timezoneId: 'America/Los_Angeles', reducedMotion: 'reduce' });
  try {
    await page.clock.install({ time: new Date('2027-01-01T07:59:00Z') });
    await page.clock.pauseAt(new Date('2027-01-01T07:59:58Z'));
    await page.goto('/');
    const terminal = page.locator('.terminal-switch');
    const calendar = terminal.locator('.calendar');
    await expect(terminal.locator('.identity-time')).toHaveText('23:59:58');
    await terminal.click();
    await terminal.click();
    await expect(calendar.locator('.day')).toHaveText('31');
    await expect(calendar.locator('.weekday')).toHaveText('Thu');
    await expect(calendar.locator('.month')).toHaveText('Dec 2026');
    await expect(calendar.locator('.display-greeting')).toHaveText('Good evening');
    await page.clock.fastForward(5000);
    await expect(calendar.locator('.day')).toHaveText('01');
    await expect(calendar.locator('.weekday')).toHaveText('Fri');
    await expect(calendar.locator('.month')).toHaveText('Jan 2027');
    await expect(calendar.locator('.display-greeting')).toHaveText('Up late?');
    await expect(page.locator('#display-status')).toContainText('2027年1月1日星期五');
    await expect(calendar).not.toContainText(':');
    await terminal.click();
    await page.clock.fastForward(9000);
    await terminal.click();
    await expect(terminal.locator('.identity-time')).toHaveText('00:00:12');
    await expect(page.locator('.display img')).toHaveCount(0);
    await expect(page.locator('#display-status')).toHaveText('当前屏幕为 42tr 和本地时间');
    await expect(terminal.locator('.signature strong')).toContainText('42tr');
  } finally {
    await page.close();
  }
});

for (const width of [320, 390, 1440]) {
  test(`the portrait stays on the graph and four figures sit above the screen at ${width}px`, async ({ browser, baseURL }) => {
    const page = await browser.newPage({ baseURL, viewport: { width, height: 844 }, hasTouch: width < 760, isMobile: width < 760 });
    try {
      await page.goto('/');
      const link = page.getByRole('link', { name: 'INTJ-A 建筑师', exact: true });
      await expect(link).toHaveAttribute('href', 'https://www.16personalities.com/intj-personality');
      await expect(link).toHaveAttribute('title', 'INTJ-A 建筑师');
      await expect(page.locator('.profile')).not.toContainText('INTJ-A');
      await expect(page.locator('.identity img, .welcome img, .portrait')).toHaveCount(0);
      const avatar = page.locator('#me .marker img');
      await expect(avatar).toBeVisible();
      await expect(page.locator('img[src*="avatar"]')).toHaveCount(1);
      await expect(page.locator('.display img, img[src*="avatar-pixel"]')).toHaveCount(0);
      await expect(page.locator('#me')).toHaveAccessibleName('42tr');
      expect(await avatar.evaluate(img => img.complete && img.naturalWidth === 256)).toBe(true);
      expect(await link.locator('img').evaluate(img => img.complete && img.naturalWidth > 0)).toBe(true);
      const collection = page.locator('.collection');
      await expect(collection.locator('.figure')).toHaveCount(4);
      await expect(collection.getByAltText('DNF 男漫游枪手')).toBeVisible();
      await expect(collection.locator('.ranger')).not.toHaveAttribute('tabindex');
      await expect(collection.locator('button, a')).toHaveCount(2);
      expect(await collection.locator('.ranger').evaluate(el => el.getAnimations({ subtree: true }).length)).toBe(0);
      await expect(page.locator('#haruhi, #bike, #life, [href="#haruhi"], [href="#bike"]')).toHaveCount(0);
      const figures = await collection.locator('.figure').evaluateAll(links => links.map(a => {
        const image = a.querySelector('img');
        const { x, y, width, height } = image.getBoundingClientRect();
        const target = a.getBoundingClientRect();
        return {
          x, y, width, height,
          visible: image.complete && image.naturalWidth > 0,
          hit: document.elementFromPoint(x + width / 2, y + height / 2)?.closest('.figure') === a,
          size: Math.min(target.width, target.height), className: a.className,
        };
      }));
      expect(figures.map(f => f.className)).toEqual(['figure haruhi', 'figure architect', 'figure ranger', 'figure model']);
      const device = await page.locator('.device').boundingBox();
      await expect(page.locator('.intro-grid a[href="/blog/posts/post-56"]')).toHaveCount(0);
      for (const [i, f] of figures.entries()) {
        expect(f.hit && f.visible).toBe(true);
        expect(f.size).toBeGreaterThanOrEqual(44);
        const contact = (f.y + f.height - device.y) / device.height;
        expect(contact).toBeGreaterThan(.03);
        expect(contact).toBeLessThan(.08);
        expect(f.x + f.width).toBeLessThan(figures[i + 1]?.x ?? device.x + device.width);
      }
      const terminal = page.locator('.terminal-switch');
      await expect(terminal).toHaveAccessibleName('切换小电脑屏幕');
      expect((await terminal.boundingBox()).height).toBeCloseTo(device.height, 0);
      await terminal.focus();
      await page.keyboard.press('Tab');
      await expect(link).toBeFocused();
      expect(await link.evaluate(el => getComputedStyle(el, '::after').content)).toContain('INTJ-A');
      await page.keyboard.press('Tab');
      await expect(collection.locator('.model')).toBeFocused();
      await page.keyboard.press('Tab');
      await expect(page.locator('.signal').first()).toBeFocused();
      await terminal.focus();
      for (const screen of ['笑脸', '日历', '爱心', '42tr']) {
        if (width < 760) await terminal.tap();
        else await terminal.press('Space');
        await expect(terminal.locator('[data-screen]:visible')).toHaveAttribute('data-screen', screen);
        await expect(terminal.locator('.display img')).toHaveCount(0);
        await expect(terminal.locator('.signature strong')).toBeVisible({ visible: screen === '42tr' });
        await expect(terminal.locator('.identity-time')).toBeVisible({ visible: screen === '42tr' });
      }
    } finally {
      await page.close();
    }
  });
}

for (const width of [320, 1440]) {
  test(`the motorcycle lights toggle in place without switching screens or jumping to the graph at ${width}px`, async ({ browser, baseURL }) => {
    const phone = width === 320;
    const page = await browser.newPage({ baseURL, viewport: { width, height: 740 }, isMobile: phone,
      hasTouch: phone, reducedMotion: phone ? 'reduce' : 'no-preference' });
    try {
      await page.goto('/');
      const bike = page.locator('.collection .model');
      const position = await page.evaluate(() => scrollY);
      const press = () => phone ? bike.tap() : bike.press('Enter');
      await press();
      await expect(bike).toHaveAttribute('aria-pressed', 'true');
      await expect(bike).toHaveAttribute('title', '熄火');
      await expect(bike.locator('.lights')).toHaveCSS('animation-name', phone ? 'none' : /^ignition/);
      await expect(bike.locator('.lights')).toHaveCSS('opacity', '1');
      await expect(page.locator('.identity-time')).toBeVisible();
      await expect(page.locator('#graph-panel')).toBeHidden();
      expect(await page.evaluate(() => scrollY)).toBe(position);
      if (phone) await press();
      else await page.keyboard.press('Escape');
      await expect(bike).toHaveAttribute('aria-pressed', 'false');
      await expect(bike).toHaveAttribute('title', '点火');
      await expect(bike.locator('.lights')).toHaveCSS('opacity', '0');
    } finally {
      await page.close();
    }
  });
}

test('terminal links lead to a single embedded category and the ESP32 article', async ({ page }) => {
  await page.goto('/');
  const home = page.locator('.home-page');
  await expect(home).not.toContainText(/HELLO, WORLD|保持好奇|点按切屏/);
  await expect(home).not.toContainText(/全栈开发者|做 AI 助手，也玩嵌入式/);
  await expect(home).not.toContainText(/把想法|可以运行的日常|AI 探索/);
  await expect(home).not.toContainText(/esp42/i);
  const labels = await home.locator('[alt], [aria-label], [title], [placeholder]').evaluateAll(elements =>
    elements.flatMap(el => [el.getAttribute('alt'), el.getAttribute('aria-label'), el.title, el.getAttribute('placeholder')]));
  expect(labels.join(' ')).not.toMatch(/esp42/i);
  await expect(page.locator('.terminal')).not.toContainText('开发手记');
  await expect(page.locator('.graph-jump, .switch-hint, [data-explore]:not(.signal)')).toHaveCount(0);
  await expect(page.locator('#esp42, #vector, [data-edge~="vector"], [data-edge~="esp42"]')).toHaveCount(0);
  await expect(home).not.toContainText(/掌上终端|向量搜索实验|嵌入式 \/ 硬件/);
  await expect(page.locator('[data-node="embedded"]')).toHaveText('嵌入式');
  await page.locator('[data-explore="embedded"]').press('Enter');
  await expect(page.locator('#graph-panel strong')).toHaveText('嵌入式');
  await expect(page.locator('[data-source="embedded esp32"]')).toHaveAttribute('href', '/blog/posts/post-56#section-1');
  await page.locator('#esp32').press('Enter');
  await expect(page.locator('[data-source="embedded esp32"]')).toHaveText('嵌入式 ↗');
  await expect(page.locator('#graph-panel strong')).toHaveText('ESP32');
  await expect(home).not.toContainText(/esp42/i);
});

for (const width of [390, 1440]) {
  test(`the five direct affiliations are visible by default and selectable in both directions at ${width}px`, async ({ browser, baseURL }) => {
    const mobile = width < 760;
    const page = await browser.newPage({ baseURL, viewport: { width, height: 844 },
      isMobile: mobile, hasTouch: mobile, reducedMotion: 'reduce' });
    const choose = selector => mobile ? page.locator(selector).tap() : page.locator(selector).press('Enter');
    const ids = ['university', 'asia', 'rich', 'recall', 'office'];
    const wire = id => page.locator(`[data-edge="me ${id}"]`);
    const checkHub = async () => {
      for (const id of ids) {
        await expect(wire(id)).toHaveAttribute('data-kind', id === 'university' ? 'education' : 'employment');
        await expect(wire(id)).not.toHaveCSS('opacity', '0');
        await expect(wire(id).locator('path').first()).toBeInViewport({ ratio: 0.999 });
        await expect(page.locator('#' + id + ' .node-label')).toBeInViewport({ ratio: 1 });
      }
    };
    try {
      await page.goto('/#toolbox');
      await page.locator('#me:enabled').waitFor();
      await page.locator('.atlas').evaluate(el => el.scrollIntoView({ block: 'start' }));
      await expect(page.locator('[data-kind="timeline"], [data-edge~="me"][data-edge~="qdrant"]')).toHaveCount(0);
      await checkHub();
      await choose('#me');
      await checkHub();
      await expect(page.locator('#qdrant')).not.toHaveClass(/near/);
      for (const id of ids) {
        await expect(wire(id)).toHaveClass(/lit/);
        await expect(page.locator('#' + id)).toHaveClass(/near/);
        await choose(`[data-jump="${id}"]`);
        await expect(page.locator('#' + id)).toHaveAttribute('aria-pressed', 'true');
        await expect(page.locator('#me')).toHaveClass(/near/);
        await expect(wire(id)).toHaveClass(/lit/);
        await expect(wire(id)).not.toHaveCSS('opacity', '0');
        await choose('[data-jump="me"]');
      }
      await page.keyboard.press('Escape');
      await checkHub();
      await choose('#pi');
      await expect(page.locator('#qdrant')).toHaveClass(/near/);
      await expect(page.locator('[data-source="pi qdrant"]')).toHaveAttribute('href', '/blog/posts/post-24#section-1');
      await choose('#qdrant');
      await expect(page.locator('[data-source="qdrant rust"]')).toHaveAttribute('href', '/blog/posts/post-24#section-4');
      await expect(page.locator('[data-article="qdrant"]')).toHaveAttribute('href', '/blog/posts/post-24');
      await expect(page.locator('[data-edge].lit')).toHaveCount(3);
      for (const id of ['pi', 'docker', 'rust']) await expect(page.locator('#' + id)).toHaveClass(/near/);
      await expect(page.locator('#me')).not.toHaveClass(/near/);
    } finally {
      await page.close();
    }
  });

  test(`one graph connects the terminal, projects and experience at ${width}px`, async ({ browser, baseURL }) => {
    const mobile = width < 760;
    const page = await browser.newPage({ baseURL, viewport: { width, height: 844 },
      isMobile: mobile, hasTouch: mobile, reducedMotion: 'reduce' });
    const choose = selector => mobile ? page.locator(selector).tap() : page.locator(selector).press('Enter');
    const selected = page.locator('[data-node][aria-pressed="true"]');
    const panel = page.locator('#graph-panel');
    try {
      await page.goto('/');
      await expect(page.locator('.atlas')).toHaveCount(1);
      await expect(page.locator('.knowledge header, .knowledge input, [data-story], [data-view-button], [data-follow], [data-route], .skill-tree, .reset-graph')).toHaveCount(0);
      await expect(panel).toBeHidden();
      await expect(selected).toHaveCount(0);
      await choose('#embedded');
      await expect(selected).toHaveAttribute('data-node', 'embedded');
      await expect(selected).toBeFocused();
      const article = panel.getByRole('link', { name: /开发手记/ });
      await expect(article).toHaveAttribute('href', '/blog/posts/post-56');
      await expect(page.locator('a[href="/blog/posts/post-56"]:visible')).toHaveCount(1);
      await expect(page.locator('[data-edge].lit')).toHaveCount(5);
      for (const id of ['esp32', 'wifi', 'wakenet', 'pi']) {
        await expect(page.locator(`[data-node="${id}"]`)).toHaveClass(/near/);
        await expect(page.locator(`[data-source="embedded ${id}"]`)).toBeVisible();
      }
      await choose('[data-node="pi"]');
      await expect(selected).toHaveAttribute('data-node', 'pi');
      await expect(page.locator('[data-source="embedded pi"]')).toHaveAttribute('href', '/blog/posts/post-56#section-3');
      await choose('[data-node="qdrant"]');
      await expect(panel.locator('[data-article]:visible')).toHaveAttribute('href', '/blog/posts/post-24');
      await choose('[data-node="qdrant"]');
      await expect(panel).toBeHidden();
      await expect(page.locator('.journal,.training,.notebook,section#life')).toHaveCount(0);
      await choose('#recall');
      await expect(panel).toContainText('软件工程师');
      await choose('[data-jump="rag"]');
      await expect(selected).toHaveAttribute('data-node', 'rag');
      await expect(page.locator('[data-node="elasticsearch"]')).toHaveClass(/near/);
      await expect(page.locator('[data-edge="elasticsearch rag"]')).toHaveClass(/lit/);
      await choose('[data-node="qa"]');
      await expect(panel.locator('[data-article="qa"][href="/resume#experience"]')).toBeVisible();
      await choose('[data-jump="patent"]');
      await expect(panel).toContainText('CN121301944A');
      await choose('#office');
      await expect(panel.locator('strong')).toHaveText('中科南京人工智能创新研究院');
      await expect(panel.locator('.fact')).toHaveText('架构师 / 研发经理');
      await choose('[data-jump="assistant"]');
      await expect(selected).toHaveAttribute('data-node', 'assistant');
      await expect(panel).toContainText('公文初稿');
      await expect(panel.locator('[data-jump="office"]')).toHaveText('中科南京人工智能创新研究院 ↝');
      await page.keyboard.press('Escape');
      await expect(selected).toHaveCount(0);
      await expect(page.locator('.dim, .lit, .near')).toHaveCount(0);
      await expect(page.locator('[data-node="assistant"]')).toBeFocused();
      await choose('#me');
      await choose('[data-jump="leetcode"]');
      await expect(panel.locator('a[href*="leetcode.cn"]')).toBeVisible();
      await choose('[data-jump="dsu"]');
      await expect(panel.locator('[data-article="dsu"]')).toHaveAttribute('href', '/blog/posts/post-49');
      await choose('[data-jump="kruskal"]');
      await expect(panel.locator('[data-article="kruskal"]')).toHaveAttribute('href', '/blog/posts/post-50');
      await choose('#me');
      await expect(panel.locator('[data-jump="bike"], [data-jump="haruhi"]')).toHaveCount(0);
      await panel.locator('strong').click();
      await expect(panel).toBeVisible();
      await panel.click({ position: { x: 3, y: 3 } });
      await expect(panel).toBeHidden();
      await expect(page.locator('[data-node]:visible')).toHaveCount(63);
    } finally {
      await page.close();
    }
  });
}

test('the current job uses the official mark and full name at every graph entry', async ({ page }) => {
  const name = '中科南京人工智能创新研究院';
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  const work = page.locator('#office');
  const mark = work.locator('img');
  await expect(work).toHaveAccessibleName(name + ' 2025 — 至今');
  await expect(work).toHaveAttribute('data-label', name);
  await expect(work.locator('.node-label')).toContainText(name);
  await expect(mark).toHaveAttribute('src', /\/airia[.-]/);
  await mark.evaluate(img => img.decode());
  expect(await mark.evaluate(img => [img.naturalWidth, img.naturalHeight])).toEqual([170, 52]);
  for (const width of [320, 390, 761, 1440]) {
    await page.setViewportSize({ width, height: 800 });
    const layout = await work.locator('.node-label').evaluate(label => {
      const text = document.createRange();
      text.selectNodeContents(label.firstChild);
      const bounds = label.getBoundingClientRect();
      const lines = [...text.getClientRects()];
      return {
        lines: lines.length,
        fits: bounds.left >= 0 && bounds.right <= innerWidth &&
          lines.every(line => line.left >= bounds.left && line.right <= bounds.right),
      };
    });
    expect(layout).toEqual({ lines: width < 761 ? 2 : 1, fits: true });
  }
  for (const id of ['me', 'assistant', 'mcp', 'agent']) {
    await page.locator('#' + id).press('Enter');
    const jump = page.locator('[data-jump="office"]');
    await expect(jump).toHaveAccessibleName(name + ' ↝');
    await jump.press('Enter');
    await expect(work).toBeFocused();
    await expect(page.locator('#graph-panel strong')).toHaveText(name);
    await expect(page.locator('[data-article="office"]')).toHaveAttribute('href', '/resume#experience');
  }
  const src = await mark.getAttribute('src');
  await page.goto('/resume');
  await expect(page.getByAltText(name, { exact: true })).toHaveAttribute('src', src);
});

test('the idle graph emphasizes education and employment and keeps them visible after escape', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/#toolbox');
  await expect(page.locator('.atlas')).toHaveClass(/running/);
  await expect(page.locator('.principal .packet:visible')).toHaveCount(5);
  await expect(page.locator('#me .bezel')).toHaveCSS('animation-name', /^revolve/);
  const drift = await page.locator('#me .bezel').evaluate(ring => {
    const animation = ring.getAnimations()[0];
    animation.pause();
    const center = ring.closest('button').getBoundingClientRect();
    const offsets = [0, .25, .5, .75].map(fraction => {
      animation.currentTime = animation.effect.getTiming().duration * fraction;
      const box = ring.getBoundingClientRect();
      return Math.hypot(box.left + box.width / 2 - center.left - center.width / 2,
        box.top + box.height / 2 - center.top - center.height / 2);
    });
    animation.play();
    return Math.max(...offsets);
  });
  expect(drift).toBeLessThan(1);
  expect(await page.locator('#office').evaluate(el => getComputedStyle(el, '::before').animationName)).toMatch(/^breathe/);
  const link = page.locator('[data-edge="me office"]');
  await expect(link).not.toHaveCSS('opacity', '0');
  await page.locator('#me').press('Enter');
  await expect(link).toHaveClass(/lit/);
  await expect(page.locator('#office')).toHaveClass(/near/);
  await page.keyboard.press('Escape');
  await expect(link).not.toHaveCSS('opacity', '0');
});

test('a jump from an employer keeps the project and its links together on short phones', async ({ browser, baseURL }) => {
  const page = await browser.newPage({ baseURL, viewport: { width: 320, height: 568 },
    isMobile: true, hasTouch: true, reducedMotion: 'reduce' });
  try {
    await page.goto('/');
    for (const [work, project] of [['recall', 'qa'], ['office', 'assistant']]) {
      await page.locator('#' + work).tap();
      await page.locator('[data-jump="' + project + '"]').tap();
      await expect(page.locator('#' + project)).toBeInViewport({ ratio: 1 });
      await expect(page.locator('#graph-panel')).toBeInViewport({ ratio: 1 });
      await page.keyboard.press('Escape');
    }
  } finally {
    await page.close();
  }
});

test('node details separate sources and jumps, keep the selected marker in place, and restore focus', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/#toolbox');
  const marker = page.locator('#assistant:enabled');
  await marker.evaluate(el => el.scrollIntoView({ block: 'center' }));
  const initialY = (await marker.boundingBox()).y;
  await marker.press('Enter');
  const panel = page.locator('#graph-panel');
  await expect(panel.locator('.badge svg')).toBeVisible();
  await expect(panel.locator('.lead a:visible')).toHaveCount(1);
  await expect(panel.locator('.resources [data-source]:visible')).toHaveCount(0);
  await expect(panel.locator('[data-jump="python"]')).toBeVisible();
  expect(Math.abs(initialY - (await marker.boundingBox()).y)).toBeLessThan(2);
  await panel.locator('[data-jump="office"]').press('Enter');
  await expect(panel.locator('.period')).toHaveText('2025 — 至今');
  await expect(panel.locator('.badge img')).toBeVisible();
  await panel.getByRole('button', { name: '关闭节点详情' }).press('Enter');
  await expect(panel).toBeHidden();
  await expect(page.locator('#office')).toBeFocused();
  await expect(page.locator('.lit, .near, .dim, .previewing')).toHaveCount(0);
});

test('arrow navigation reaches each node without adding 63 tab stops', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/#toolbox');
  await expect(page.locator('.atlas [tabindex="0"]')).toHaveCount(1);
  await page.locator('[data-node="embedded"]').focus();
  const seen = new Set();
  for (let i = 0; i < 63; i++) {
    seen.add(await page.locator('.atlas :focus').getAttribute('data-node'));
    await page.keyboard.press('ArrowRight');
  }
  expect(seen.size).toBe(63);
  await page.keyboard.press('Space');
  await expect(page.locator('[data-node="embedded"]')).toHaveAttribute('aria-pressed', 'true');
  await page.keyboard.press('Tab');
  await expect(page.locator('[data-article="embedded"]')).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(page.locator('#graph-panel')).toBeHidden();
  await expect(page.locator('[data-node="embedded"]')).toBeFocused();
});

for (const width of [320, 1440]) {
  test(`all original skills and every project remain selectable in place at ${width}px`, async ({ browser, baseURL }) => {
    const touch = width === 320;
    const page = await browser.newPage({ baseURL, viewport: { width, height: 840 },
      isMobile: touch, hasTouch: touch, reducedMotion: 'reduce' });
    try {
      await page.goto('/#toolbox');
      const chart = page.locator('.atlas');
      await expect(chart.locator('[data-skill]:visible')).toHaveCount(36);
      await expect(chart.locator('[data-category]:visible')).toHaveCount(7);
      await expect(chart.locator('[data-edge]')).toHaveCount(125);
      await expect(chart.locator('[data-kind="practice"]')).toHaveCount(26);
      await expect(chart.locator('[data-overview] path[d]')).not.toHaveCount(0);
      const inventory = await chart.evaluate(el => Object.fromEntries([...el.querySelectorAll('[data-category]')].map(group => [
        group.dataset.label,
        [...el.querySelectorAll('[data-group="' + group.dataset.node + '"]')].map(child => child.dataset.label).sort(),
      ])));
      for (const [category, skills] of Object.entries(originalSkills)) expect(inventory[category]).toEqual([...skills].sort());
      const nodes = await chart.locator('[data-node]').all();
      expect(nodes.length).toBe(63);
      const collisions = await chart.evaluate(el => {
        const targets = [...el.querySelectorAll('[data-node], .node-label, .marker, .solve')].map(item => ({
          id: item.closest('[data-node]').dataset.node, rect: item.getBoundingClientRect(),
        }));
        return targets.flatMap(({ id, rect: a }, i) => targets.slice(i + 1)
          .filter(({ id: other, rect: b }) => id !== other && a.left < b.right && b.left < a.right
            && a.top < b.bottom && b.top < a.bottom)
          .map(({ id: other }) => [id, other]));
      });
      expect(collisions).toEqual([]);
      for (const node of nodes) {
        const id = await node.getAttribute('data-node');
        const box = await node.boundingBox();
        expect(Math.min(box.width, box.height)).toBeGreaterThanOrEqual(44);
        if (touch) await node.tap();
        else await node.click();
        await expect(node).toHaveAttribute('aria-pressed', 'true');
        const neighbors = await chart.locator(`[data-edge~="${id}"]`).count();
        await expect(chart.locator('.near')).toHaveCount(neighbors);
        await expect(chart.locator('.lit')).toHaveCount(neighbors);
        await expect(page.locator('#graph-panel strong')).toHaveText(await node.getAttribute('data-label'));
      }
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
    } finally {
      await page.close();
    }
  });
}

test('terminal supports taps with reduced motion on narrow phones', async ({ browser, baseURL }) => {
  const page = await browser.newPage({ baseURL, viewport: { width: 320, height: 740 }, isMobile: true, hasTouch: true, reducedMotion: 'reduce' });
  try {
    await page.goto('/');
    const terminal = page.locator('.terminal-switch');
    await expect(terminal).toBeInViewport();
    await expect(terminal.locator('.display img')).toHaveCount(0);
    await expect(terminal.locator('.signature strong')).toBeInViewport();
    await expect(terminal.locator('.identity-time')).toBeInViewport();
    await expect(terminal.locator('.identity-time')).toHaveText(/^\d{2}:\d{2}:\d{2}$/);
    for (const screen of ['笑脸', '日历', '爱心', '42tr']) {
      await terminal.tap();
      await expect(terminal.locator('[data-screen]:visible')).toHaveAttribute('data-screen', screen);
      const text = await terminal.locator('.display').innerText();
      expect(/\d{1,2}:\d{2}/.test(text)).toBe(screen === '42tr');
      expect(text).not.toMatch(/\p{Script=Han}/u);
    }
    await expect(terminal.locator('.face')).toHaveCSS('animation-name', 'none');
    await expect(page.locator('.pulse').first()).toHaveCSS('animation-name', 'none');
    await page.locator('.signal[data-explore="embedded"]').tap();
    await expect(page.locator('[data-node="embedded"]')).toHaveAttribute('aria-pressed', 'true');
    await expect(page.locator('#me .bezel')).toHaveCSS('animation-name', 'none');
    expect(await page.locator('.atlas').evaluate(el => el.getAnimations({ subtree: true }).length)).toBe(0);
    await page.locator('[data-node="embedded"]').tap();
    await expect(page.locator('#graph-panel')).toBeHidden();
    await page.locator('.footer a[href="#home"]').tap();
    await expect(terminal).toBeInViewport();
  } finally {
    await page.close();
  }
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
  await card.click();
  await expect(page.locator('#graph-panel [data-leetcode="global_ranking"]')).toHaveText('7');
  await expect(page.locator('#graph-panel [data-leetcode="local_total_participants"]')).toHaveText('30');
  await expect(card.locator('[data-leetcode="questions"]')).toHaveText('100 / 200');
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
  await page.locator('#leetcode').click();
  const card = page.locator('.knowledge');
  for (const width of [768, 820, 960, 961, 1024]) {
    await page.setViewportSize({ width, height: 1024 });
    await expect.poll(() => card.evaluate((el) => {
      const rows = [...el.querySelectorAll('.ranking, .solve')];
      if (rows.length !== 3) return ['missing stats'];
      return rows.filter(row => {
        const box = row.getBoundingClientRect();
        const range = document.createRange();
        range.selectNodeContents(row);
        const rects = [...range.getClientRects()];
        return box.left < 0 || box.right > innerWidth || !rects.length
          || Math.max(...rects.map(r => r.top)) >= Math.min(...rects.map(r => r.bottom));
      }).map(row => row.innerText);
    }), { message: `LeetCode contents at ${width}px` }).toEqual([]);
  }
});

for (const width of [320, 390, 1440]) {
  test(`resume opens and downloads the same selectable A4 PDF at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: width === 320 ? 568 : 900 });
    await page.goto('/resume');
    const open = page.locator('[data-print-resume]');
    const dialog = page.getByRole('dialog', { name: '简历 PDF 预览' });
    const paper = dialog.locator('canvas');
    let pdf;
    await page.route('**/resume.pdf', async route => {
      const response = await route.fetch();
      pdf = await response.body();
      await route.fulfill({ response });
    });
    await open.press('Enter');
    await expect(dialog.getByRole('button', { name: /关闭预览/ })).toBeFocused();
    await expect(paper).toBeInViewport({ ratio: .999 });
    expect(pdf.toString('latin1').match(/\/Type\s*\/Page\b/g)).toHaveLength(1);
    const original = await paper.boundingBox();
    expect(original.width / original.height).toBeCloseTo(210 / 297, 2);
    const text = await dialog.locator('.textLayer').evaluate(el => {
      const selection = window.getSelection();
      selection.selectAllChildren(el);
      const value = selection.toString().normalize('NFKC').replace(/\s/g, '');
      selection.removeAllRanges();
      return value;
    });
    for (const phrase of ['刘阳', '电子科技大学', '亚信科技', '北京睿企', '华为', '中科南京人工智能创新研究院', '能力矩阵']) {
      expect(text).toContain(phrase);
    }
    await dialog.getByRole('button', { name: '放大' }).click();
    expect((await paper.boundingBox()).width).toBeGreaterThan(original.width);
    await dialog.getByText('适合整页').click();
    await expect(paper).toBeInViewport({ ratio: .999 });
    await page.keyboard.press('Escape');
    await expect(open).toBeFocused();
    await open.click();
    await expect(paper).toBeVisible();
    const file = page.waitForEvent('download');
    await dialog.getByText('下载 PDF').click();
    const download = await file;
    expect(download.suggestedFilename()).toMatch(/\.pdf$/);
    expect((await readFile(await download.path())).equals(pdf)).toBe(true);
    await dialog.locator('form button').click();
    await expect(dialog).toBeHidden();
    await expect(open).toBeFocused();
  });
}

test('PDF preview offers print, retries failed requests and preserves the reading position', async ({ page }) => {
  await page.route('**/resume.pdf', route => route.fulfill({ status: 503 }), { times: 1 });
  await page.goto('/resume');
  await page.evaluate(() => {
    scrollTo({ top: 335, behavior: 'instant' });
    document.querySelector('[data-print-resume]').click();
  });
  const dialog = page.locator('#resume-preview');
  await expect(dialog.getByRole('button', { name: '打印' })).toBeVisible();
  await dialog.getByText('重新加载').click();
  await expect(dialog.locator('canvas')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect.poll(() => page.evaluate(() => scrollY)).toBe(335);
});

test('resume print button works and PDF uses one A4 page', async ({ page }) => {
  await page.goto('/resume');
  await page.evaluate(() => { window.print = () => { window.printCalled = true; }; });
  await page.locator('[data-print-resume]').click();
  await expect(page.locator('#resume-preview canvas')).toBeVisible();
  expect(await page.evaluate(() => window.printCalled)).toBeFalsy();
  await page.locator('[data-print]').click();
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

test('the featured article appears once and every active month links to its first post without scripts', async ({ browser, baseURL }) => {
  const page = await browser.newPage({ baseURL, javaScriptEnabled: false, viewport: { width: 320, height: 740 }, isMobile: true, hasTouch: true });
  try {
    await page.goto('/blog');
    const entries = await page.locator('.post-row').evaluateAll(rows => rows.map(row => ({
      month: row.querySelector('time').dateTime.slice(0, 7), id: row.id, href: row.href,
    })));
    expect(new Set(entries.map(entry => entry.href)).size).toBe(entries.length);
    await expect(page.locator('.feature')).toHaveCount(1);
    const months = [...new Set(entries.map(entry => entry.month))];
    const points = page.locator('.timeline a.sample');
    await expect(points).toHaveCount(months.length);
    for (const month of months) {
      const articles = entries.filter(entry => entry.month === month);
      const [year, number] = month.split('-');
      const target = '#' + articles[0].id;
      await expect(page.locator(`.sample[href="${target}"]`)).toHaveAccessibleName(`${year} 年 ${Number(number)} 月 · ${articles.length} 篇`);
    }
    const point = points.nth(1);
    const target = await point.getAttribute('href');
    await point.tap();
    await expect(page.locator(target)).toBeInViewport();
    await page.setViewportSize({ width: 1440, height: 900 });
    await points.last().press('Enter');
    await expect(page.locator(await points.last().getAttribute('href'))).toBeInViewport();
  } finally {
    await page.close();
  }
});

test('the article progress line follows reading and jumps in the table of contents', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/blog/posts/post-57');
  const width = () => page.locator('.reading-track span').evaluate(el => el.offsetWidth);
  await expect.poll(width).toBe(0);
  await page.locator('.detail-aside a[href="#section-5"]').press('Enter');
  await expect.poll(width).toBeGreaterThan(0);
  await expect(page.locator('.toc-title span')).toHaveText(/^5 \/ /);
  await page.evaluate(() => scrollTo(0, document.body.scrollHeight));
  await expect.poll(width).toBe(1440);
});

test('the compact archive keeps dates, year links and five titles on the first mobile screen', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/blog');
  await expect(page.locator('.post-date').first()).toBeInViewport({ ratio: 1 });
  await expect(page.locator('.post-title').nth(4)).toBeInViewport({ ratio: 1 });
  await expect(page.locator('.months, .post-summary, .post-tags, .post-arrow')).toHaveCount(0);
  await expect(page.locator('.reading-nav a[href="/blog/rss.xml"]')).toBeVisible();
  await page.locator('.post-row').nth(1).press('Enter');
  await expect(page.locator('.detail-title')).toBeInViewport();
  await expect(page.locator('.detail-summary, .detail-header .prompt')).toHaveCount(0);
  await expect(page.locator('.markdown-body > :first-child')).toBeInViewport();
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

test('archive year links point to the first article of each year', async ({ page }) => {
  await page.goto('/blog');
  const rows = page.locator('.post-row');
  const dates = await rows.locator('time').allTextContents();
  const years = [...new Set(dates.map(date => date.slice(0, 4)))];
  await expect(page.locator('.years a')).toHaveCount(years.length);
  for (const year of years) {
    const link = page.locator(`.years a[href="#year-${year}"]`);
    const first = rows.nth(dates.findIndex(date => date.startsWith(year)));
    await link.press('Enter');
    await expect(first).toHaveAttribute('id', 'year-' + year);
    await expect(first).toBeInViewport();
    await expect(link).toHaveAccessibleName(year + ' 年，' + dates.filter(date => date.startsWith(year)).length + ' 篇');
  }
});

test('long articles support keyboard navigation, code scrolling and reduced motion', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/blog/posts/post-56');
  const section = page.locator('.detail-aside a[href="#section-3"]');
  await section.press('Enter');
  await expect(section).toHaveAttribute('aria-current', 'location');
  await expect(page.locator('#section-3')).toBeInViewport();
  const demos = page.locator('.markdown-body video[data-demo]');
  await demos.first().scrollIntoViewIfNeeded();
  expect(await demos.evaluateAll(els => els.length > 0 && els.every(v => v.controls && v.paused && !v.autoplay))).toBe(true);
  await page.setViewportSize({ width: 320, height: 740 });
  await page.goto('/blog/posts/post-57');
  const code = page.locator('.markdown-body pre').first();
  await code.press('ArrowRight');
  await expect.poll(() => code.evaluate(el => el.scrollLeft)).toBeGreaterThan(0);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
  await page.locator('.reading-nav a').first().press('Enter');
  await expect(page.locator('.post-row').first()).toBeVisible();
});

for (const width of [390, 1440]) {
  test(`routes avoid labels and reveal cross-group edges on focus at ${width}px`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.setViewportSize({ width, height: 844 });
    await page.goto('/#toolbox');
    const atlas = page.locator('.atlas');
    const hits = () => atlas.evaluate(el => {
      const origin = el.querySelector('.connections').getBoundingClientRect();
      const labels = [...el.querySelectorAll('.node-label, .solve, #graph-panel a, .fact, #graph-panel strong')]
        .map(item => item.getBoundingClientRect()).filter(box => box.width);
      return [...el.querySelectorAll('[data-edge]')].filter(g => {
        if (Number(getComputedStyle(g).opacity) === 0) return false;
        const wire = g.querySelector('path');
        const length = wire.getTotalLength();
        for (let i = 0; i < length; i += 3) {
          const { x, y } = wire.getPointAtLength(i);
          if (labels.some(r => x + origin.x > r.left && x + origin.x < r.right &&
            y + origin.y > r.top && y + origin.y < r.bottom)) return true;
        }
        return false;
      }).map(g => g.dataset.edge);
    });
    await expect(atlas.locator('[data-overview] path[d]')).not.toHaveCount(0);
    expect(await hits()).toEqual([]);
    const remote = atlas.locator('[data-edge="ocr rag"]');
    await expect(remote).toHaveCSS('opacity', '0');
    await atlas.locator('#rag').focus();
    await expect(remote).toHaveClass(/peek/);
    expect(await hits()).toEqual([]);
    await page.keyboard.press('Escape');
    await expect(remote).toHaveCSS('opacity', '0');
    for (const id of ['me', 'assistant', 'office', 'qa', 'crm', 'nlp', 'rust', 'backend']) {
      await atlas.locator('#' + id).click();
      expect(await hits()).toEqual([]);
      if (id === 'rust') {
        // Opening the readout must not push neighboring Qdrant and Rust
        // apart or force a trip around the programming languages label.
        for (const edge of ['language rust', 'qdrant rust']) {
          const link = atlas.locator(`[data-edge="${edge}"]`);
          await expect(link).toHaveClass(/lit/);
          expect(await link.locator('path').first().evaluate(path => path.getTotalLength()))
            .toBeLessThan(width === 390 ? 110 : 320);
        }
      }
      await page.keyboard.press('Escape');
    }
  });
}

test('technology hubs outrank their icons and keep short spokes and project links direct', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/#toolbox');
  await expect(page.locator('#me')).toBeEnabled();
  for (const width of [320, 390, 540, 760, 761, 1024, 1280, 1440]) {
    await page.setViewportSize({ width, height: 844 });
    const { ratios, detours } = await page.locator('.atlas').evaluate(async atlas => {
      await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
      const size = el => el.getBoundingClientRect().width;
      const icons = [...atlas.querySelectorAll('.marked .marker svg')].map(size).sort((a, b) => a - b);
      const typical = icons[Math.floor(icons.length / 2)];
      const ratios = [...atlas.querySelectorAll('.category:not(.featured) .marker svg')].map(el => size(el) / typical);
      const spokes = atlas.querySelectorAll('[data-kind="category"], [data-kind="work"]');
      const detours = [...spokes].filter(edge => {
        const wire = edge.querySelector('path');
        const length = wire.getTotalLength();
        const a = wire.getPointAtLength(0), b = wire.getPointAtLength(length);
        return !length || length > 1.12 * Math.hypot(a.x - b.x, a.y - b.y);
      }).map(edge => edge.dataset.edge);
      return { ratios, detours };
    });
    expect(ratios).toHaveLength(6);
    expect(Math.min(...ratios)).toBeGreaterThanOrEqual(1.4);
    expect(Math.max(...ratios)).toBeLessThanOrEqual(1.6);
    expect(detours, 'overview at ' + width).toEqual([]);
  }
});

for (const width of [320, 390, 1440]) {
  test(`42tr and each skill domain are one hop apart in either direction at ${width}px`, async ({ browser, baseURL }) => {
    const touch = width < 761;
    const page = await browser.newPage({ baseURL, viewport: { width, height: 844 },
      isMobile: touch, hasTouch: touch, reducedMotion: 'reduce' });
    try {
      await page.goto('/#toolbox');
      const choose = selector => touch ? page.locator(selector).tap() : page.locator(selector).press('Enter');
      const groups = ['language', 'ai', 'backend', 'frontend', 'ops', 'infrastructure'];
      const paths = () => page.locator('[data-kind="expertise"] path:first-child').evaluateAll(els =>
        els.map(el => el.getAttribute('d')));
      await expect(page.locator('#me')).toBeEnabled();
      const initial = await paths();
      expect(initial).toHaveLength(groups.length);
      await choose('#me');
      for (const id of groups) {
        const wire = page.locator(`[data-edge="me ${id}"]`);
        await expect(wire).toHaveClass(/lit/);
        await expect(page.locator('#' + id)).toHaveClass(/near/);
        await choose(`[data-jump="${id}"]`);
        await expect(page.locator('#' + id)).toHaveAttribute('aria-pressed', 'true');
        await expect(wire).toHaveClass(/lit/);
        await expect(page.locator('#me')).toHaveClass(/near/);
        await expect(page.locator('#graph-panel')).toBeInViewport({ ratio: .99 });
        await choose('[data-jump="me"]');
        await expect(page.locator('#me')).toHaveAttribute('aria-pressed', 'true');
      }
      await page.keyboard.press('Escape');
      await expect(page.locator('#graph-panel')).toBeHidden();
      expect(await paths()).toEqual(initial);
    } finally {
      await page.close();
    }
  });
}

test('the visible overview reaches every node from 42tr before and after exploring', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/#toolbox');
  const atlas = page.locator('.atlas');
  await expect(page.locator('#me')).toBeEnabled();
  const disconnected = () => atlas.evaluate(el => {
    const neighbors = new Map([...el.querySelectorAll('[data-node]')].map(node => [node.id, []]));
    const origin = el.querySelector('.connections').getBoundingClientRect();
    const name = el.querySelector('#me .node-label').getBoundingClientRect();
    for (const wire of el.querySelectorAll('[data-edge]')) {
      const path = wire.querySelector('path');
      const group = getComputedStyle(wire);
      const style = getComputedStyle(path);
      if (group.visibility !== 'visible' || style.visibility !== 'visible' ||
        group.display === 'none' || style.display === 'none' || style.stroke === 'none' ||
        Number(group.opacity) * Number(style.opacity) * Number(style.strokeOpacity) < .4 ||
        parseFloat(style.strokeWidth) < 1 || path.getTotalLength() < 1) continue;
      const [from, to] = wire.dataset.edge.split(' ');
      if (wire.dataset.kind === 'expertise') {
        // A shared stretch is fine, but each path must start at the
        // nameplate and reach its own hub without traversing a third node.
        const hub = el.querySelector('#' + to + ' .marker').getBoundingClientRect();
        const start = path.getPointAtLength(0), end = path.getPointAtLength(path.getTotalLength());
        if (Math.abs(start.x + origin.x - name.x - name.width / 2) > 1 ||
          Math.abs(start.y + origin.y - name.bottom) > 1 ||
          Math.abs(end.x + origin.x - hub.x - hub.width / 2) > 1 ||
          Math.abs(end.y + origin.y - hub.y - hub.height / 2) > 1) continue;
        const others = [...el.querySelectorAll('.marker, .practice-hub, .node-label, .solve')]
          .filter(item => ![from, to].includes(item.closest('[data-node]').id))
          .map(item => item.getBoundingClientRect()).filter(box => box.width);
        for (let t = 0; t < path.getTotalLength(); t += 3) {
          const point = path.getPointAtLength(t);
          const x = origin.x + point.x, y = origin.y + point.y;
          if (others.some(box => box.left < x && x < box.right && box.top < y && y < box.bottom)) return [to];
        }
      }
      neighbors.get(from).push(to);
      neighbors.get(to).push(from);
    }
    const visited = new Set(['me']);
    for (const id of visited) for (const other of neighbors.get(id)) visited.add(other);
    const categories = [...el.querySelectorAll('[data-category]')].map(n => n.id);
    return [...neighbors.keys()].filter(id => !visited.has(id) ||
      (categories.includes(id) && !neighbors.get('me').includes(id)));
  });
  for (const width of [320, 390, 540, 760, 761, 1024, 1280, 1440]) {
    await page.setViewportSize({ width, height: 844 });
    await atlas.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
    expect(await disconnected(), 'default ' + width).toEqual([]);
    await page.locator('#embedded').press('Enter');
    await expect(page.locator('[data-edge="me embedded"]')).toHaveClass(/lit/);
    await page.keyboard.press('Escape');
    expect(await disconnected(), 'restored ' + width).toEqual([]);
  }
});

test('the graph ends at the skills without residual interest links or empty rows', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/#toolbox');
  const atlas = page.locator('.atlas');
  await expect(page.locator('#me')).toBeEnabled();
  await expect(atlas.locator('[data-kind="interest"], [data-edge~="bike"], [data-edge~="haruhi"]')).toHaveCount(0);
  await expect(atlas).not.toContainText(/摩托|凉宫春日/);
  expect(await page.locator('[data-explore]').evaluateAll(links =>
    links.every(link => document.getElementById(link.dataset.explore)?.hasAttribute('data-node')))).toBe(true);
  for (const width of [320, 390, 760, 761, 1024, 1440]) {
    await page.setViewportSize({ width, height: 844 });
    const gap = await page.evaluate(() => {
      const bottom = Math.max(...[...document.querySelectorAll('[data-skill], [data-skill] .node-label')].map(el => el.getBoundingClientRect().bottom));
      return document.querySelector('.footer').getBoundingClientRect().top - bottom;
    });
    expect(gap).toBeGreaterThan(4);
    expect(gap).toBeLessThan(52);
  }
});

test('local technology icons reveal names on hover and keyboard focus without rerouting', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/#toolbox');
  await expect(page.locator('#me')).toBeEnabled();
  const marks = page.locator('.marked');
  await expect(marks.locator('.node-label:visible')).toHaveCount(0);
  await expect(page.locator('#rag .node-label')).toBeVisible();
  const symbols = await marks.locator('use').evaluateAll(uses => uses.map(el => {
    const url = new URL(el.getAttribute('href'), location.href);
    return [url.origin === location.origin, url.hash, el.closest('button').id, el.getBBox().width];
  }));
  expect(symbols.length).toBeGreaterThan(25);
  for (const [local, hash, id, width] of symbols) {
    expect(local).toBe(true);
    expect(hash).toBe('#' + id);
    expect(width).toBeGreaterThan(6);
  }
  const paths = () => page.locator('[data-overview] path:first-child').evaluateAll(els => els.map(el => el.getAttribute('d')));
  for (const name of ['Qdrant', 'Postgres', 'Redis', 'Vue', 'React', 'Python', 'Java', 'Rust', 'Git', 'Docker']) {
    const button = page.locator('.marked[data-label="' + name + '"]');
    const tip = button.locator('.node-label');
    await expect(button).toHaveAccessibleName(name);
    await expect(button.locator('use')).toHaveCount(1);
    const before = await paths();
    await button.hover();
    await expect(tip).toHaveText(name);
    await expect(tip).toBeInViewport({ ratio: 1 });
    expect(await paths()).toEqual(before);
    await page.mouse.move(0, 0);
    await expect(tip).toBeHidden();
    await button.focus();
    await page.keyboard.press('ArrowRight');
    await page.keyboard.press('ArrowLeft');
    await expect(tip).toBeVisible();
    await button.press('Enter');
    await expect(page.locator('#graph-panel strong')).toHaveText(name);
    await page.keyboard.press('Escape');
    await expect(button).toBeFocused();
    await expect(tip).toBeHidden();
  }
});

test('names stay inside the viewport and clear of adjacent targets at both graph breakpoints', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/#toolbox');
  await expect(page.locator('#me')).toBeEnabled();
  for (const width of [320, 760, 761, 1440]) {
    await page.setViewportSize({ width, height: 844 });
    const violations = await page.locator('.atlas').evaluate(atlas => {
      const targets = [...atlas.querySelectorAll('.node, .node:not(.marked) .node-label, .solve')];
      return [...atlas.querySelectorAll('.marked')].flatMap(button => {
        button.scrollIntoView({ block: 'center', behavior: 'instant' });
        button.dispatchEvent(new PointerEvent('pointerenter', { pointerType: 'mouse' }));
        const box = button.querySelector('.node-label').getBoundingClientRect();
        const covered = targets.some(other => {
          const r = other.getBoundingClientRect();
          return other !== button && r.left < box.right && r.right > box.left && r.bottom > box.top && r.top < box.bottom;
        });
        button.dispatchEvent(new PointerEvent('pointerleave', { pointerType: 'mouse' }));
        return covered || !box.width || box.left < 0 || box.right > innerWidth || box.top < 0 || box.bottom > innerHeight
          ? [button.id] : [];
      });
    });
    expect(violations, 'width ' + width).toEqual([]);
  }
});

test('one tap on a database icon reveals its name and details without a sticky tooltip', async ({ browser, baseURL }) => {
  const page = await browser.newPage({ baseURL, viewport: { width: 320, height: 640 },
    hasTouch: true, isMobile: true, reducedMotion: 'reduce' });
  try {
    await page.goto('/#toolbox');
    for (const id of ['qdrant', 'postgres', 'redis']) {
      const button = page.locator('#' + id);
      await button.tap();
      await expect(button).toHaveAttribute('aria-pressed', 'true');
      await expect(page.locator('#graph-panel strong')).toHaveText(await button.getAttribute('data-label'));
      await expect(page.locator('#graph-panel strong')).toBeInViewport({ ratio: 1 });
      await expect(page.locator('.marked .node-label:visible')).toHaveCount(0);
      await button.tap();
      await expect(page.locator('#graph-panel')).toBeHidden();
      await expect(page.locator('.marked .node-label:visible')).toHaveCount(0);
    }
  } finally {
    await page.close();
  }
});
