// TP-04-003 / TC-04-003 - "Partial mock candidate"
// Only the Tamil step can be set up: the Language list has no blank choice and there is no dormitory manager interface.
import { test, expect } from '@playwright/test';
import { BanjirWatch, STATIONS } from '../helpers/banjirwatch';

const AREA = STATIONS['KLN-003'];

test.describe('TC-04-003 Verify the alert is sent in the subscriber\'s profile language, or in Bahasa Malaysia when no language is set, and that dormitory residents get their own, the group main or English language', () => {
  test('TC-04-003 #1 Tamil subscriber receives the Warning in Tamil', async ({ page }) => {
    const bw = await BanjirWatch.open(page);
    await bw.clearAllAlerts();
    await bw.registerSubscriber({ phone: '000-0000001', language: 'Tamil', channel: 'Push notification', areas: [AREA] });
    await bw.setAreaLevel('KLN-003', 'Warning');
    await bw.recordInbox();
    const push = bw.alertsFor(AREA, 'Warning', 'PUSH').locator('.msg');
    await expect(push, 'the Warning is received').toHaveCount(1);
    // TCS: "the alert arrives in Tamil." The "PUSH (hh:mm)" label and the Malaysian place name are not part of the translation.
    const message = (await push.innerText()).replace(/^\s*PUSH\s*\(\d\d:\d\d\)/, '').replace(AREA, '');
    expect.soft(message, 'the message is written in Tamil script').toMatch(/[\u0B80-\u0BFF]/);
    expect.soft(message, 'no words are left in Latin script').not.toMatch(/[A-Za-z]/);
  });

  test('TC-04-003 #2 subscriber with no language set receives Bahasa Malaysia', async () => {
    test.skip(true, 'COULD NOT BE TESTED: the Language list has no blank choice, so a subscriber without a language cannot be registered');
  });

  test('TC-04-003 #3 TCOV-04-018 Bengali and Nepali residents get their own language, manager gets a copy', async () => {
    test.skip(true, 'COULD NOT BE TESTED: no dormitory manager accounts or resident records');
  });

  test('TC-04-003 #4 TCOV-04-019 resident with no language gets the group main language, or English', async () => {
    test.skip(true, 'COULD NOT BE TESTED: no dormitory manager accounts, resident records or group main language setting');
  });
});
