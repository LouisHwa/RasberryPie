// Throwaway: what the screen shows for the controls AR-02 to AR-07 need. Visible text only.
import { test } from '@playwright/test';
import { BanjirWatch } from '../helpers/banjirwatch';
test('dynamic controls', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 1600 });
  const bw = await BanjirWatch.open(page); const a = bw.app;
  const log = async (t: string) => console.log(`## ${t}\n` + (await a.locator('section:visible').innerText()).replace(/\n+/g, '\n'));
  const inbox = async (t: string) => { await bw.openView('Subscriber app'); console.log(`## inbox ${t}: ` + (await a.locator('#inbox').innerText()).replace(/\n+/g, ' / ')); };
  await bw.registerSubscriber({ phone: '000-0000001', language: 'English', channel: 'Push notification', areas: ['Kelana Delta Farmland', 'Industrial Park'] });
  await log('after register');
  await bw.sendReading({ station: 'KLN-005', river: 1, rain: 35, rise: 0 }); await inbox('push watch');
  await bw.sendReading({ station: 'KLN-005', river: 1, rain: 90, rise: 0 }); await inbox('push pending danger');
  await bw.openView('SDMU dashboard'); await a.getByRole('button', { name: 'Reject', exact: true }).click(); await log('after reject');
  await bw.sendReading({ station: 'KLN-005', river: 1, rain: 90, rise: 0 });
  await bw.openView('SDMU dashboard'); await a.getByRole('button', { name: 'Approve', exact: true }).click(); await log('after approve'); await inbox('push danger');
  const items = a.locator('#inbox .it'); console.log('inbox item links/buttons/roles:', await items.first().locator('a,button,[role],[tabindex]').count());
  for (const language of ['Bahasa Malaysia', 'Mandarin', 'Tamil', 'Temuan', 'Jah Hut']) { await bw.registerSubscriber({ phone: '000-0000001', language, channel: 'SMS', areas: [] }); await inbox('sms ' + language); }
  await bw.registerSubscriber({ phone: '000-0000001', language: 'English', channel: 'Voice call', areas: [] }); await inbox('voice');
  await bw.registerSubscriber({ phone: '000-0000002', language: 'English', channel: 'SMS', areas: [] }); await log('second number registered');
  await bw.advanceClock10Minutes(3); await log('30 min later');
  await bw.submitVolunteerReport({ area: 'Industrial Park', depth: 'Knee', description: 'dummy', photo: true }); await log('volunteer'); 
  await bw.openView('SDMU dashboard'); await log('dashboard with report');
  await bw.openView('Subscriber app'); await a.getByRole('button', { name: 'Unsubscribe', exact: true }).click(); await log('after unsubscribe');
  await bw.openView('SDMU dashboard'); await log('dashboard after unsubscribe');
});
