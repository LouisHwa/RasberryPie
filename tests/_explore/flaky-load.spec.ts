// Throwaway: does the Google Sites embed reload after it first becomes visible?
import { test } from '@playwright/test';
for (let i = 1; i <= 12; i++) test(`load ${i}`, async ({ page }) => {
  const t0 = Date.now(); const ev: string[] = [];
  page.on('framenavigated', f => { if (f !== page.mainFrame()) ev.push(`${Date.now() - t0} nav ${f.name() || '-'}`); });
  page.on('framedetached', f => ev.push(`${Date.now() - t0} detached ${f.name() || '-'}`));
  page.on('load', () => ev.push(`${Date.now() - t0} LOAD`));
  await page.goto('https://sites.google.com/view/swe3043?usp=sharing', { waitUntil: 'commit' });
  const app = page.frameLocator('iframe[aria-label="Custom embed"]').frameLocator('#innerFrame').frameLocator('#userHtmlFrame');
  await app.locator('header').waitFor(); ev.push(`${Date.now() - t0} APP VISIBLE`);
  await app.locator('header').evaluate(e => { (e.ownerDocument.defaultView as any).__mark = 1; });
  await page.waitForTimeout(6000);
  const kept = await app.locator('header').evaluate(e => (e.ownerDocument.defaultView as any).__mark === 1);
  console.log(i, 'same document after 6 s:', kept, ev.join(' | '));
});
