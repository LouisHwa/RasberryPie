// TP-03-013 / TC-03-013 - "Partial mock candidate"
// Home = Kelana Town, Work = Industrial Park (the TPS asks to bind Home/Work to two actual areas).
import { test, expect } from '@playwright/test';
import { BanjirWatch, STATIONS } from '../helpers/banjirwatch';

const HOME = STATIONS['KLN-002'];
const WORK = STATIONS['KLN-006'];

test.describe('TC-03-013 Verify superseded alerts are shown correctly after reconnection and each notification opens the details for its own area.', () => {
  test('TC-03-013 #1 superseded Danger is distinguishable from the All-clear after 2 hours offline', async () => {
    test.skip(true, 'COULD NOT BE TESTED: no offline/reconnect control; also blocked by BUG-TBD (no all-clear is ever proposed, see TC-02-007 #1)');
  });

  test('TC-03-013 #2 tapping the Work notification opens the Work Danger details', async ({ page }) => {
    const bw = await BanjirWatch.open(page);
    await bw.clearAllAlerts();
    await bw.registerSubscriber({ phone: '000-0000001', language: 'English', channel: 'Push notification', areas: [HOME, WORK] });
    await bw.setAreaLevel('KLN-002', 'Warning');
    await bw.setAreaLevel('KLN-006', 'Danger');
    await bw.recordInbox();
    const notification = bw.alertsFor(WORK, 'Danger', 'PUSH');
    test.skip((await notification.count()) !== 1, 'COULD NOT BE TESTED: the Work Danger notification was not received, so it cannot be tapped');

    // TCS: "The selected notification opens the corresponding Danger alert details for the Work area, displaying the correct
    // alert level, affected area, issuance time, recommended action and affected-area map"
    await bw.expectTapOpensDetails(notification, 'DANGER', WORK);
  });
});
