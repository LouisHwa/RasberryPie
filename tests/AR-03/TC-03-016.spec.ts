// TP-03-016 / TC-03-016 - "Partial mock candidate"
// "My alerts" shows a VOICE entry as text only; there is no audio, keypad, emergency contact or call attempt control.
import { test, expect, Page } from '@playwright/test';
import { BanjirWatch, note, STATIONS } from '../helpers/banjirwatch';

const AREA = STATIONS['KLN-002'];

async function openWithSubscriber(page: Page, channel: 'Voice call' | 'SMS') {
  const bw = await BanjirWatch.open(page);
  await bw.clearAllAlerts();
  await bw.registerSubscriber({ phone: '000-0000001', language: 'English', channel, areas: [AREA] });
  return bw;
}

test.describe('TC-03-016 Verify voice calls are made only for Danger to Voice Call subscribers, play at the slow rate, retry until answered and respond to keys 1 and 2, and announce the 24-hour issue time', () => {
  test('TC-03-016 #1 Voice Call subscriber gets a voice call for Danger', async ({ page }) => {
    const bw = await openWithSubscriber(page, 'Voice call');
    await bw.setAreaLevel('KLN-002', 'Danger');
    await bw.recordInbox();
    note('partial observation', 'COULD NOT BE TESTED: that a call was really placed, because the build shows a text entry only (no call record or audio)');
    // TCS: "the subscriber receives an automated voice call."
    await expect(bw.alertsFor(AREA, 'Danger', 'VOICE'), 'one voice call entry for Danger').toHaveCount(1);
  });

  test('TC-03-016 #2 message plays in Bahasa Malaysia, repeated once, with the 24-hour time and logged reference', async () => {
    test.skip(true, 'COULD NOT BE TESTED: no control to answer the call, no audio and no voice alert log (text alone is not audio proof, TPS TP-03-016)');
  });

  test('TC-03-016 #3 no further retries after the first retry is answered', async () => {
    test.skip(true, 'COULD NOT BE TESTED: no control to answer or ignore a call and no call attempt records');
  });

  test('TC-03-016 #4 pressing 1 records that the alert was received', async () => {
    test.skip(true, 'COULD NOT BE TESTED: no keypad control and no acknowledgement record');
  });

  test('TC-03-016 #5 pressing 2 alerts the emergency contact', async () => {
    test.skip(true, 'COULD NOT BE TESTED: no keypad control and no emergency contact field');
  });

  test('TC-03-016 #6 no voice call when the area changes from Watch to Warning', async ({ page }) => {
    const bw = await openWithSubscriber(page, 'Voice call');
    await bw.setAreaLevel('KLN-002', 'Watch');
    await bw.setAreaLevel('KLN-002', 'Warning');
    await bw.recordInbox();
    // TCS: "no voice call is made."
    await expect(bw.alertsFor(AREA, 'Warning', 'VOICE'), 'no voice call for Warning').toHaveCount(0);
  });

  test('TC-03-016 #7 SMS-only subscriber gets no voice call for Danger', async ({ page }) => {
    const bw = await openWithSubscriber(page, 'SMS');
    await bw.setAreaLevel('KLN-002', 'Danger');
    await bw.recordInbox();
    await expect(bw.alertsFor(AREA, 'Danger'), 'precondition: the Danger alert reached this subscriber').toHaveCount(1);
    // TCS: "no voice call is made."
    await expect(bw.alertsFor(AREA, 'Danger', 'VOICE'), 'no voice call for an SMS-only subscriber').toHaveCount(0);
  });

  test('TC-03-016 #8 message is spoken at 80% of the standard rate', async () => {
    test.skip(true, 'COULD NOT BE TESTED: no audio to measure the speaking rate');
  });
});
