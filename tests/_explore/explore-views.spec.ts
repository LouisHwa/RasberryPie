// Throwaway exploration script. Prints only what a tester can see: iframes, labels,
// buttons, fields and on-screen responses. It does not print the page's scripts.
import { test, FrameLocator } from '@playwright/test';

const VIEWS = ['Subscriber app', 'Sensors', 'SDMU dashboard', 'Volunteer'];

async function listControls(app: FrameLocator, title: string) {
  const rows = await app.locator('section:visible').locator('h2,label,button,input,select,textarea').evaluateAll(els =>
    els.map(e => {
      const t = e.tagName.toLowerCase();
      if (t === 'select') return `select  #${e.id} data=${JSON.stringify((e as HTMLElement).dataset)} options=${[...(e as HTMLSelectElement).options].map(o => o.text).join(' ; ')}`;
      if (t === 'input' || t === 'textarea') { const i = e as HTMLInputElement; return `${t}   #${i.id} data=${JSON.stringify(i.dataset)} type=${i.type} value="${i.value}" placeholder="${i.placeholder}"`; }
      return `${t}  "${(e as HTMLElement).innerText.trim()}"`;
    }));
  console.log(`--- ${title} ---\n` + rows.join('\n'));
}

test('explore the four views', async ({ page }) => {
  await page.goto('https://sites.google.com/view/swe3043?usp=sharing');
  const app = page.frameLocator('iframe[aria-label="Custom embed"]').frameLocator('#innerFrame').frameLocator('#userHtmlFrame');
  await app.locator('header').waitFor();
  console.log('iframes:', page.frames().map(f => f.name() || '(top)').join(' > '));
  console.log('header:', await app.locator('header').innerText());
  const view = (n: string) => app.locator('#nav').getByRole('button', { name: n, exact: true }).click();
  const clock = () => app.locator('#clk').innerText();
  for (const v of VIEWS) { await view(v); await listControls(app, v); }

  const send = async (station: string, river: string, rain: string, ok = true) => {
    await view('Sensors');
    await app.locator('#sa').selectOption({ label: station });
    await app.locator('#sr').fill(river); await app.locator('#sm').fill(rain);
    await app.locator('#so').setChecked(ok);
    const before = await clock();
    await app.getByRole('button', { name: 'Send reading' }).click();
    console.log(`reading river=${river} rain=${rain} working=${ok} clock ${before} -> ${await clock()} response: ${await app.locator('#sres').innerText()}`);
  };
  const dash = async (title: string) => {
    await view('SDMU dashboard');
    console.log(`--- dashboard ${title} --- clock ${await clock()}\npending: ${await app.locator('#pend').innerText()}\nissued: ${await app.locator('#iss').innerText()}\naudit: ${await app.locator('#log').innerText()}`);
  };
  // Responses on an area that is not used as a TCS data point
  await send('KLN-005 | Kelana Delta Farmland', '1.0', '5');
  await send('KLN-005 | Kelana Delta Farmland', '1.0', '35');
  await send('KLN-005 | Kelana Delta Farmland', '1.0', '400');
  await send('KLN-005 | Kelana Delta Farmland', '1.0', '5', false);
  await send('KLN-005 | Kelana Delta Farmland', '1.0', '90');
  await dash('after readings');
  await listControls(app, 'SDMU dashboard with a pending Danger');
  await app.getByRole('button', { name: 'Advance clock 10 minutes' }).click();
  await dash('after Advance clock 10 minutes');
  await app.getByRole('button', { name: 'Clear all alerts' }).click();
  await dash('after Clear all alerts');
  await page.reload();
  await app.locator('header').waitFor();
  await dash('after page reload');
});
