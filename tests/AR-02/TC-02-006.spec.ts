// TP-02-006 / TC-02-006 - "Partial mock candidate"
// KLN-007 Student Hostel Zone, river 2.5 m, rise 0 m/h, forecast 40 mm: rain 60 mm/h for Warning, then 80 mm/h for Danger.
import { test, expect } from '@playwright/test';
import { BanjirWatch, note, STATIONS } from '../helpers/banjirwatch';

const AREA = STATIONS['KLN-007'];

test.describe('TC-02-006 Verify escalation from Warning to Danger changes the alert state and sends a new alert to all affected subscribers.', () => {
  test('TC-02-006 #1 issued Warning escalates to Danger', async ({ page }) => {
    const bw = await BanjirWatch.open(page);
    await bw.clearAllAlerts();
    await bw.setAreaLevel('KLN-007', 'Warning');
    await bw.openView('SDMU dashboard');
    await expect(bw.issued, 'precondition: the Warning is issued').toContainText(`WARNING ${AREA}`);
    await bw.setAreaLevel('KLN-007', 'Danger'); // sends rain 80 mm/h and approves the draft
    await bw.recordDashboard();
    note('partial observation', 'COULD NOT BE TESTED: the state name "Escalated (S4)", because the dashboard does not show lifecycle state names');
    // TCS: "The alert moves from Issued (S3) to Escalated (S4)." Visible part: the area goes from an issued Warning to an issued Danger.
    await expect.soft(bw.issued, 'the area is raised from Warning to Danger').toContainText(`DANGER ${AREA}`);
    await expect.soft(bw.auditLog, 'the raised alert is recorded').toContainText(`Alert issued: DANGER for ${AREA}`);
  });

  test('TC-02-006 #2 all 3 subscribers in the area receive the new Danger alert', async () => {
    test.skip(true, 'COULD NOT BE TESTED: the build keeps one subscriber at a time (a second registration replaces the first), so 3 recipients cannot be set up or compared');
  });
});
