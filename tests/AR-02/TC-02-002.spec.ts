// TP-02-002 / TC-02-002 - "Manual or Playwright candidate for visible rejection"
// The draft has a Reject button. No reason field is shown; the TPS says to compare that observation against the TCS.
import { test, expect } from '@playwright/test';
import { BanjirWatch, note } from '../helpers/banjirwatch';

const REASON = 'False sensor reading';

test.describe('TC-02-002 Verify an officer rejects a pending Danger alert with a reason and the alert moves to Cancelled.', () => {
  test(`TC-02-002 #1 pending Danger is rejected with the reason "${REASON}"`, async ({ page }) => {
    const bw = await BanjirWatch.open(page);
    await bw.clearAllAlerts();
    await bw.sendReading({ station: 'KLN-001', river: 2.5, rain: 80, rise: 0, forecast: 40 });
    await bw.openView('SDMU dashboard');
    test.skip(!(await bw.pending.innerText()).includes('DANGER'), 'COULD NOT BE TESTED: no pending Danger draft was created to reject (see TC-02-001 #1)');
    note('evidence', `Draft controls before rejection: ${(await bw.pending.locator('label, button').allInnerTexts()).join(' | ')}`);

    await bw.pending.getByRole('button', { name: 'Reject', exact: true }).click();
    await bw.recordDashboard();
    note('partial observation', 'COULD NOT BE TESTED: the state name "Cancelled (S6)", because the dashboard does not show lifecycle state names');

    // TCS: "The alert moves from Pending Approval (S2) to Cancelled (S6), the reason is recorded and no alert is issued."
    await expect.soft(bw.pending, 'the alert left Pending Approval').toHaveText('None.');
    await expect.soft(bw.issued, 'no alert is issued').toHaveText('None.');
    await expect.soft(bw.auditLog, 'the rejection reason is recorded').toContainText(REASON);
  });
});
