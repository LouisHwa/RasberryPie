// TP-03-015 / TC-03-015 - "Partial mock candidate"
// One individual SMS subscriber for Kelana Town. The dormitory Watch exception belongs to TC-04-006.
import { test, expect, Page } from '@playwright/test';
import { BanjirWatch, note, STATIONS } from '../helpers/banjirwatch';

const AREA = STATIONS['KLN-002'];

async function openWithSmsSubscriber(page: Page) {
  const bw = await BanjirWatch.open(page);
  await bw.clearAllAlerts();
  await bw.registerSubscriber({ phone: '000-0000001', language: 'English', channel: 'SMS', areas: [AREA] });
  return bw;
}

test.describe('TC-03-015 Verify SMS alerts to individual subscribers are sent only for Warning and Danger, show the required content and cost the subscriber nothing, with Danger sent first near the SMS cap', () => {
  test('TC-03-015 #1 area changes from Watch to Warning and an SMS is received', async ({ page }) => {
    const bw = await openWithSmsSubscriber(page);
    await bw.setAreaLevel('KLN-002', 'Watch');
    await bw.setAreaLevel('KLN-002', 'Warning');
    await bw.recordInbox();
    note('partial observation', 'COULD NOT BE TESTED: receipt on a basic phone with no internet access, because the build has no phone or network fixture');
    // TCS: "the phone receives an SMS alert (A-48)."
    await expect(bw.alertsFor(AREA, 'Warning', 'SMS'), 'one SMS for the Warning').toHaveCount(1);
  });

  test('TC-03-015 #2 Danger SMS shows level, area, action, reference number and 24-hour time', async ({ page }) => {
    const bw = await openWithSmsSubscriber(page);
    await bw.setAreaLevel('KLN-002', 'Danger');
    await bw.recordInbox();
    note('partial observation', 'COULD NOT BE TESTED: the exact 14:30, "Evacuate immediately" and BW-20261208-0002 fixture values, because they cannot be set. The required fields are checked on a real Danger SMS.');
    const sms = bw.alertsFor(AREA, 'Danger', 'SMS').locator('.msg');
    await expect(sms, 'the Danger SMS is received').toHaveCount(1);
    // TCS: "A Danger SMS shows the level, the area, the recommended action, the reference number and the 24-hour issue time"
    await expect.soft(sms, 'shows the level').toContainText(/danger/i);
    await expect.soft(sms, 'shows the area').toContainText(AREA);
    await expect.soft(sms, 'shows the recommended action').toContainText(/evacuate/i);
    await expect.soft(sms, 'shows a reference number in the BW-YYYYMMDD-NNNN form').toContainText(/BW-\d{8}-\d{4}/);
    await expect.soft(sms, 'shows the 24-hour issue time').toContainText(/\b([01]\d|2[0-3]):[0-5]\d\b/);
  });

  test('TC-03-015 #3 prepaid credit stays at RM5.00 after an alert SMS', async () => {
    test.skip(true, 'COULD NOT BE TESTED: the build has no prepaid credit balance');
  });

  test('TC-03-015 #4 area changes from Normal to Watch and no SMS is sent', async ({ page }) => {
    const bw = await openWithSmsSubscriber(page);
    await bw.setAreaLevel('KLN-002', 'Normal');
    await bw.setAreaLevel('KLN-002', 'Watch');
    await bw.recordInbox();
    // TCS: "no SMS is sent to the individual subscriber (A-48)."
    await expect(bw.alertsFor(AREA, 'Watch', 'SMS'), 'no SMS for Watch').toHaveCount(0);
  });

  test('TC-03-015 #5 TCOV-03-048 Danger SMS is sent before Warning SMS near the 1.5 million cap', async () => {
    test.skip(true, 'COULD NOT BE TESTED: no SMS budget counter and no handover order log');
  });
});
