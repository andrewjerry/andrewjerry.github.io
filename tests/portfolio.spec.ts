import { test, expect } from '@playwright/test';
import { AxeBuilder } from '@axe-core/playwright';

const demos = ['ioc-scan', 'dfir-parsekit', 'domain-posture-audit', 'safe-genui-spec'];
const layers = ['agent-ward', 'agent-egress-proxy', 'agent-sandbox-verify'];

for (const [width, height] of [
  [320, 700],
  [390, 844],
  [768, 1024],
  [1366, 900],
]) {
  test(`Static portfolio at ${width}px`, async ({ page, baseURL }, info) => {
    const errors: string[] = [];
    page.on('pageerror', (error) => errors.push(error.message));
    page.on('console', (msg) => {
      if (['warning', 'error'].includes(msg.type())) errors.push(msg.text());
    });
    page.on('requestfailed', (req) => errors.push('Request failed ' + req.url()));
    page.on('request', (req) => {
      if (new URL(req.url()).origin !== baseURL) errors.push('Offsite request ' + req.url());
    });
    page.on('response', (res) => {
      if (res.status() >= 400) errors.push(res.status() + ' ' + res.url());
    });
    await page.setViewportSize({ width, height });
    await page.goto('/');
    await page.evaluate(() => document.fonts.ready);
    await expect(page.locator('.controls')).toBeVisible();
    await expect(page.locator('figure img')).toHaveJSProperty('complete', true);
    const overflow = () => page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    expect(await overflow()).toBe(0);
    await page.screenshot({ path: info.outputPath(`preview-${width}.png`), animations: 'disabled' });
    await page.screenshot({
      path: info.outputPath(`full-${width}.png`),
      animations: 'disabled',
      fullPage: true,
    });
    const invalid = await page.locator('a').evaluateAll((links: HTMLAnchorElement[]) =>
      links
        .filter((link) => {
          if (link.origin === location.origin) return !document.getElementById(link.hash.slice(1));
          return (
            link.protocol !== 'https:' ||
            link.target !== '_blank' ||
            !link.relList.contains('noopener') ||
            !link.relList.contains('noreferrer')
          );
        })
        .map((link) => link.href),
    );
    expect(invalid).toEqual([]);
    const repos = await page
      .locator('#tools .repo a')
      .evaluateAll((links: HTMLAnchorElement[]) => links.map((link) => link.href));
    expect(new Set(repos).size).toBe(17);
    expect(repos.every((url) => url.startsWith('https://github.com/andrewjerry/'))).toBeTruthy();
    for (const name of demos) {
      await expect(page.locator(`a[href="https://andrewjerry.github.io/${name}/"]`)).toHaveCount(2);
    }

    await page.emulateMedia({ reducedMotion: 'reduce' });
    await expect(page.locator('html')).toHaveCSS('scroll-behavior', 'auto');
    await page.keyboard.press('Tab');
    await expect(page.locator('.skip')).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(page).toHaveURL(/#main$/);
    for (const name of layers) {
      const link = page.locator(`figure a[href="#${name}"]`);
      await link.click();
      await expect(page.locator('#' + name)).toBeInViewport();
      await expect(page.locator('#' + name)).toBeFocused();
    }
    await page.locator('.actions a[href="#demos"]').click();
    await expect(page.locator('#demos h2')).toBeInViewport();
    await page.locator('nav a[href="#tools"]').click();
    const rows = page.locator('#tools li:visible');
    for (const [track, count] of Object.entries({ all: 17, appsec: 6, agents: 6, cloud: 5 })) {
      const filter = page.locator(`[data-filter="${track}"]`);
      await filter.press('Space');
      await expect(filter).toHaveAttribute('aria-pressed', 'true');
      await expect(rows).toHaveCount(count);
    }
    const search = page.getByRole('searchbox');
    await search.fill('PostgreSQL');
    await expect(rows).toHaveCount(1);
    await expect(rows).toContainText('pg-rls-guardrails');
    await page.reload();
    await expect(rows).toHaveCount(1);
    await search.fill('no matching tools');
    await expect(rows).toHaveCount(0);
    expect(await overflow()).toBe(0);
    await page.getByRole('button', { name: 'Clear filters' }).click();
    await expect(search).toBeFocused();
    await expect(rows).toHaveCount(17);
    await page.locator('footer a').last().click();
    await expect(page.locator('header')).toBeInViewport();
    expect(errors).toEqual([]);
    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'])
      .analyze();
    expect(results.violations.map((v) => [v.id, v.nodes.map((n) => n.target)])).toEqual([]);
  });
}

test('All links work without client JavaScript', async ({ browser, baseURL }) => {
  const page = await browser.newPage({ javaScriptEnabled: false });
  await page.goto(baseURL!);
  await expect(page.locator('#tools li:visible')).toHaveCount(17);
  await expect(page.locator('.demos a:visible')).toHaveCount(4);
  await expect(page.locator('.controls')).toBeHidden();
  await page.close();
});
