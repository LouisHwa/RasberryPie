// TP-02-001 / TC-02-001 - "Partial mock candidate"
// TD-02-A: KLN-001, river 2.5 m, rain 80 mm/h, rise 0 m/h, forecast 40 mm, working sensor.
import { test, expect, Page } from '@playwright/test';
import { BanjirWatch, STATIONS } from '../helpers/banjirwatch';

const AREA = STATIONS['KLN-001'];

async function createDraft(page: Page) {
  const bw = await BanjirWatch.open(page);
  await bw.clearAllAlerts();
  await bw.sendReading({ station: 'KLN-001', river: 2.5, rain: 80, rise: 0, forecast: 40 });
  await bw.recordDashboard();
  return bw;
}

test.describe('TC-02-001 Verify a Danger alert enters Pending Approval, reaches all on-duty officers and is issued after officer approval within 10 minutes.', () => {
  test('TC-02-001 #1 Danger draft is created and moves to Pending Approval', async ({ page }) => {
    const bw = await createDraft(page);
    // TCS: "A Danger Draft is created and moves from Draft (S1) to Pending Approval (S2)."
    await expect.soft(bw.auditLog, 'a Danger draft is created').toContainText(`Danger draft created for ${AREA}`);
    await expect.soft(bw.pending, 'the draft is awaiting approval').toContainText('DANGER');
    await expect.soft(bw.pending.locator('select').first().locator('option:checked'), 'for the right area').toHaveText(AREA);
    await expect.soft(bw.issued, 'it is pending, not issued').toHaveText('None.');
  });

  test('TC-02-001 #2 every officer on duty receives the approval request', async () => {
    test.skip(true, 'COULD NOT BE TESTED: the build has no officer accounts or duty list, so the two recipients cannot be checked');
  });

  test('TC-02-001 #3 officer approves within 10 minutes and the alert is issued', async ({ page }) => {
    const bw = await createDraft(page);
    test.skip(!(await bw.pending.innerText()).includes('DANGER'), 'COULD NOT BE TESTED: no pending Danger draft was created to approve (see TC-02-001 #1)');
    await bw.approvePendingDanger();
    await bw.recordDashboard();
    // TCS: "The alert moves from Pending Approval (S2) to Issued (S3) and the release is recorded."
    await expect.soft(bw.pending, 'the alert left Pending Approval').toHaveText('None.');
    await expect.soft(bw.issued, 'the alert is issued').toContainText(`DANGER ${AREA}`);
    await expect.soft(bw.auditLog, 'the release is recorded').toContainText(`Alert issued: DANGER for ${AREA}`);
  });
});
