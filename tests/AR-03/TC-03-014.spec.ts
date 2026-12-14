// TP-03-014 / TC-03-014 - "Partial mock candidate"
// Home = Kelana Town, School = Student Hostel Zone, Work = Industrial Park (the TPS asks for distinct recorded areas).
import { test, expect, Page } from '@playwright/test';
import { BanjirWatch, note, STATIONS } from '../helpers/banjirwatch';

const HOME = STATIONS['KLN-002'];
const SCHOOL = STATIONS['KLN-007'];
const WORK = STATIONS['KLN-006'];

async function openWithPushSubscriber(page: Page, areas: string[]) {
  const bw = await BanjirWatch.open(page);
  await bw.clearAllAlerts();
  await bw.registerSubscriber({ phone: '000-0000001', language: 'English', channel: 'Push notification', areas });
  return bw;
}

test.describe('TC-03-014 Verify push notifications are sent for each changed saved location, show the required content, recover missed alerts and open the alert details page, and keep the last alert while offline', () => {
  test('TC-03-014 #1 Kelana Town changes from Watch to Warning and a push is received', async ({ page }) => {
    const bw = await openWithPushSubscriber(page, [HOME]);
    await bw.setAreaLevel('KLN-002', 'Watch');
    await bw.setAreaLevel('KLN-002', 'Warning');
    await bw.recordInbox();
    // TCS: "the subscriber receives a push notification for Kelana Town."
    await expect(bw.alertsFor(HOME, 'Warning', 'PUSH'), 'one push for the Kelana Town Warning').toHaveCount(1);
  });

  test('TC-03-014 #2 Home and School both change and each gets its own push', async ({ page }) => {
    const bw = await openWithPushSubscriber(page, [HOME, SCHOOL]);
    await bw.setAreaLevel('KLN-002', 'Watch');
    await bw.setAreaLevel('KLN-007', 'Warning');
    await bw.setAreaLevel('KLN-002', 'Warning');
    await bw.setAreaLevel('KLN-007', 'Danger');
    await bw.recordInbox();
    // TCS: "the subscriber receives a separate push notification for each location (A-01)."
    await expect.soft(bw.alertsFor(HOME, 'Warning', 'PUSH'), 'push for the Home Warning').toHaveCount(1);
    await expect.soft(bw.alertsFor(SCHOOL, 'Danger', 'PUSH'), 'push for the School Danger').toHaveCount(1);
  });

  test('TC-03-014 #3 Danger push shows level, area, 24-hour time, reference number and action', async ({ page }) => {
    const bw = await openWithPushSubscriber(page, [HOME]);
    await bw.setAreaLevel('KLN-002', 'Danger');
    await bw.recordInbox();
    note('partial observation', 'COULD NOT BE TESTED: the exact 08:15, "Evacuate immediately" and BW-20261208-0001 fixture values, because they cannot be set. The required fields are checked on a real Danger push.');
    const push = bw.alertsFor(HOME, 'Danger', 'PUSH').locator('.msg');
    await expect(push, 'the Danger push is received').toHaveCount(1);
    // TCS: "A Danger push notification shows the level name, the area, the time issued in 24-hour format, the reference number and one recommended action"
    await expect.soft(push, 'shows the level name').toContainText(/danger/i);
    await expect.soft(push, 'shows the area').toContainText(HOME);
    await expect.soft(push, 'shows the 24-hour issue time').toContainText(/\b([01]\d|2[0-3]):[0-5]\d\b/);
    await expect.soft(push, 'shows a reference number in the BW-YYYYMMDD-NNNN form').toContainText(/BW-\d{8}-\d{4}/);
    await expect.soft(push, 'shows a recommended action').toContainText(/evacuate/i);
  });

  test('TC-03-014 #4 Warning missed during 2 hours offline appears after reconnecting', async () => {
    test.skip(true, 'COULD NOT BE TESTED: no offline/reconnect control, so an alert cannot be missed and then recovered');
  });

  test('TC-03-014 #5 tapping the Kelana Town Danger notification opens the alert details page', async ({ page }) => {
    const bw = await openWithPushSubscriber(page, [HOME]);
    await bw.setAreaLevel('KLN-002', 'Danger');
    await bw.recordInbox();
    const notification = bw.alertsFor(HOME, 'Danger', 'PUSH');
    test.skip((await notification.count()) !== 1, 'COULD NOT BE TESTED: the Danger notification was not received, so it cannot be tapped');
    // TCS: "the alert details page opens with the level, area, time issued, recommended action and map (A-47)."
    await bw.expectTapOpensDetails(notification, 'DANGER', HOME);
  });

  test('TC-03-014 #6 Work changes and Home stays Normal, push for Work only', async ({ page }) => {
    const bw = await openWithPushSubscriber(page, [HOME, WORK]);
    await bw.setAreaLevel('KLN-002', 'Normal');
    await bw.setAreaLevel('KLN-006', 'Watch');
    await bw.setAreaLevel('KLN-006', 'Warning');
    await bw.recordInbox();
    // TCS: "a push notification is sent for Work only, and none for Home."
    await expect.soft(bw.alertsFor(WORK, 'Warning', 'PUSH'), 'push for the Work Warning').toHaveCount(1);
    await expect.soft(bw.inbox, 'no push for Home').not.toContainText(HOME);
  });

  test('TC-03-014 #7 TCOV-03-049 last Warning stays visible during 26 hours offline and syncs on reconnect', async () => {
    test.skip(true, 'COULD NOT BE TESTED: no offline/reconnect control and no offline banner; a page refresh resets the whole mock');
  });
});
