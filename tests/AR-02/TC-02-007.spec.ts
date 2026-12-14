// TP-02-007 / TC-02-007 - "Partial mock candidate with additional timing/approval controls"
// Step 4 waits 9 minutes in real time, as the TPS instructs.
import { test, expect } from '@playwright/test';
import { BanjirWatch, note } from '../helpers/banjirwatch';

const ALL_CLEAR = /all[- ]clear/i; // does not match the button "Clear all alerts" or the log line "All alerts cleared"
const BELOW_WATCH = { station: 'KLN-002', river: 2.5, rain: 10, rise: 0 } as const;

const minutes = (hhmm: string) => Number(hhmm.slice(0, 2)) * 60 + Number(hhmm.slice(3, 5));

test.describe('TC-02-007 Verify issued and escalated alerts resolve after 30 minutes below Watch and an approved all-clear, and that 29 minutes does not trigger an all-clear proposal.', () => {
  test('TC-02-007 #1 issued alert resolves after 30 minutes below Watch', async ({ page }) => {
    const bw = await BanjirWatch.open(page);
    await bw.clearAllAlerts();
    await bw.setAreaLevel('KLN-002', 'Warning');
    await bw.sendReading(BELOW_WATCH);
    for (let i = 0; i < 3; i++) { // TCS: advance 10 minutes three times, sending a below-Watch reading each time
      await bw.advanceClock10Minutes();
      await bw.sendReading(BELOW_WATCH);
    }
    await bw.recordDashboard();
    // TCS: "The alert moves from Issued (S3) to Resolved (S5)" after the all-clear is approved. The engine must propose it first.
    await expect(bw.app.locator('section:visible'), 'an all-clear is proposed after 30 minutes below Watch').toContainText(ALL_CLEAR);
    // Not reachable in BW-0.9.3-RC1: no all-clear control has ever been seen, so its selector cannot be verified (SPR-04).
    throw new Error('SCRIPT INCOMPLETE: an all-clear proposal is now shown; add its approval control and the Resolved check');
  });

  test('TC-02-007 #2 escalated alert resolves after 30 minutes below Watch', async () => {
    test.skip(true, 'COULD NOT BE TESTED: blocked by BUG-TBD (no all-clear is ever proposed, see TC-02-007 #1), so there is nothing to approve');
  });

  test('TC-02-007 #3 officer approves the proposed all-clear and the alert is resolved', async () => {
    test.skip(true, 'COULD NOT BE TESTED: blocked by BUG-TBD (no all-clear is ever proposed, see TC-02-007 #1), so there is nothing to approve');
  });

  test('TC-02-007 #4 29 minutes below Watch proposes no all-clear and the alert stays active', async ({ page }) => {
    test.setTimeout(15 * 60_000); // 20 simulated minutes plus a 9-minute real wait
    const bw = await BanjirWatch.open(page);
    await bw.clearAllAlerts();
    await bw.setAreaLevel('KLN-002', 'Warning');
    await bw.sendReading(BELOW_WATCH); // one reading only: every further reading would add a minute
    await bw.advanceClock10Minutes(2);

    const before = await bw.clock.innerText();
    await page.waitForTimeout(9 * 60_000);
    const after = await bw.clock.innerText();
    note('evidence', `Displayed clock before the 9-minute wait: ${before}; after: ${after}`);
    await bw.recordDashboard();
    test.skip(minutes(after) - minutes(before) !== 9,
      `COULD NOT BE TESTED: the displayed clock does not follow real time (${before} before and ${after} after a 9-minute wait), so 29 minutes cannot be reached`);

    // TCS: "no all-clear is proposed and the alert stays active."
    await expect.soft(bw.app.locator('section:visible'), 'no all-clear is proposed at 29 minutes').not.toContainText(ALL_CLEAR);
    await expect.soft(bw.issued, 'the alert stays active').toContainText('WARNING Kelana Town');
  });
});
