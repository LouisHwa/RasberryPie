// TP-02-003 / TC-02-003 - "Additional simulation required for full CR-09 rule"
// Step 4 is obsolete (TCOV-02-015) and is not scripted. Only step 6 can be set up with visible controls:
// one confirming station and no officer reply for exactly 10 minutes ("Advance clock 10 minutes" once).
import { test, expect } from '@playwright/test';
import { BanjirWatch, note, STATIONS } from '../helpers/banjirwatch';

test.describe('TC-02-003 Verify automatic release after 10 minutes with two confirming stations and two missed officer calls, no automatic release at 9 minutes, and the Reply 1 fallback with an interim Warning and the supervisor’s 5-minute decision', () => {
  test('TC-02-003 #1 two stations confirm and two missed calls, alert moves to Issued', async () => {
    test.skip(true, 'COULD NOT BE TESTED: no officer call log or call simulator to create the two missed calls, and no area adjacency settings');
  });

  test('TC-02-003 #2 automatic release after 10 minutes with two stations and two missed calls', async () => {
    test.skip(true, 'COULD NOT BE TESTED: no officer call log or call simulator to create two missed calls 2 minutes apart');
  });

  test('TC-02-003 #3 no release at 9 minutes', async () => {
    test.skip(true, 'COULD NOT BE TESTED: 9 minutes needs a finer clock than "Advance clock 10 minutes", and missed calls cannot be created');
  });

  test('TC-02-003 #5 TCOV-02-023 one missed call does not release Danger', async () => {
    test.skip(true, 'COULD NOT BE TESTED: no officer call log or call simulator to create exactly one missed call');
  });

  test('TC-02-003 #6 TCOV-02-024 one confirming station and no reply for 10 minutes keeps Danger pending', async ({ page }) => {
    const bw = await BanjirWatch.open(page);
    const area = STATIONS['KLN-003'];
    await bw.clearAllAlerts();
    await bw.sendReading({ station: 'KLN-003', river: 2.5, rain: 80, rise: 0 });
    await bw.openView('SDMU dashboard');
    test.skip(!(await bw.pending.innerText()).includes('DANGER'), 'COULD NOT BE TESTED: no pending Danger draft was created (see TC-02-001 #1)');
    await bw.recordDashboard();
    await bw.advanceClock10Minutes();
    await bw.recordDashboard();
    note('partial observation', 'COULD NOT BE TESTED: supervisor contact and its audit details, because the build has no supervisor or contact records');

    // TCS: "Danger is not automatically released; the draft stays pending. ... the configured interim Warning goes only to the target area"
    await expect.soft(bw.issued, 'Danger is not automatically released').not.toContainText('DANGER');
    await expect.soft(bw.pending, 'the draft stays pending').toContainText('DANGER');
    await expect.soft(bw.issued, 'the interim Warning is issued for the target area').toContainText(`WARNING ${area}`);
  });

  test('TC-02-003 #7 TCOV-02-025 supervisor approves at 3 minutes', async () => {
    test.skip(true, 'COULD NOT BE TESTED: no supervisor account, and 3 minutes needs a finer clock than "Advance clock 10 minutes"');
  });

  test('TC-02-003 #8 TCOV-02-026 no supervisor reply in 5 minutes escalates to the next supervisor', async () => {
    test.skip(true, 'COULD NOT BE TESTED: no supervisor accounts, and 5 minutes needs a finer clock than "Advance clock 10 minutes"');
  });
});
