# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: AR-03\TC-03-014.spec.ts >> TC-03-014 Verify push notifications are sent for each changed saved location, show the required content, recover missed alerts and open the alert details page, and keep the last alert while offline >> TC-03-014 #3 Danger push shows level, area, 24-hour time, reference number and action
- Location: tests\AR-03\TC-03-014.spec.ts:39:3

# Error details

```
Error: shows a reference number in the BW-YYYYMMDD-NNNN form

expect(locator).toContainText(expected) failed

Locator: locator('iframe[aria-label="Custom embed"]').contentFrame().locator('#innerFrame').contentFrame().locator('#userHtmlFrame').contentFrame().locator('#inbox').locator('.it').filter({ hasText: /^\s*Danger\s*Kelana Town/i }).filter({ hasText: 'PUSH' }).locator('.msg')
Expected pattern: /BW-\d{8}-\d{4}/
Received string:  "PUSH (08:01) DANGER alert: Kelana Town. Evacuate now."
Timeout: 5000ms

Call log:
  - shows a reference number in the BW-YYYYMMDD-NNNN form locator('iframe[aria-label="Custom embed"]').contentFrame().locator('#innerFrame').contentFrame().locator('#userHtmlFrame').contentFrame().locator('#inbox').locator('.it').filter({ hasText: /^\s*Danger\s*Kelana Town/i }).filter({ hasText: 'PUSH' }).locator('.msg') with timeout 5000ms
  - waiting for locator('iframe[aria-label="Custom embed"]').contentFrame().locator('#innerFrame').contentFrame().locator('#userHtmlFrame').contentFrame().locator('#inbox').locator('.it').filter({ hasText: /^\s*Danger\s*Kelana Town/i }).filter({ hasText: 'PUSH' }).locator('.msg')
    14 × locator resolved to <div class="msg">…</div>
       - unexpected value "PUSH (08:01) DANGER alert: Kelana Town. Evacuate now."

```

```yaml
- text: "PUSH (08:01) DANGER alert: Kelana Town. Evacuate now."
```

# Test source

```ts
  1  | // TP-03-014 / TC-03-014 - "Partial mock candidate"
  2  | // Home = Kelana Town, School = Student Hostel Zone, Work = Industrial Park (the TPS asks for distinct recorded areas).
  3  | import { test, expect, Page } from '@playwright/test';
  4  | import { BanjirWatch, note, STATIONS } from '../helpers/banjirwatch';
  5  | 
  6  | const HOME = STATIONS['KLN-002'];
  7  | const SCHOOL = STATIONS['KLN-007'];
  8  | const WORK = STATIONS['KLN-006'];
  9  | 
  10 | async function openWithPushSubscriber(page: Page, areas: string[]) {
  11 |   const bw = await BanjirWatch.open(page);
  12 |   await bw.clearAllAlerts();
  13 |   await bw.registerSubscriber({ phone: '000-0000001', language: 'English', channel: 'Push notification', areas });
  14 |   return bw;
  15 | }
  16 | 
  17 | test.describe('TC-03-014 Verify push notifications are sent for each changed saved location, show the required content, recover missed alerts and open the alert details page, and keep the last alert while offline', () => {
  18 |   test('TC-03-014 #1 Kelana Town changes from Watch to Warning and a push is received', async ({ page }) => {
  19 |     const bw = await openWithPushSubscriber(page, [HOME]);
  20 |     await bw.setAreaLevel('KLN-002', 'Watch');
  21 |     await bw.setAreaLevel('KLN-002', 'Warning');
  22 |     await bw.recordInbox();
  23 |     // TCS: "the subscriber receives a push notification for Kelana Town."
  24 |     await expect(bw.alertsFor(HOME, 'Warning', 'PUSH'), 'one push for the Kelana Town Warning').toHaveCount(1);
  25 |   });
  26 | 
  27 |   test('TC-03-014 #2 Home and School both change and each gets its own push', async ({ page }) => {
  28 |     const bw = await openWithPushSubscriber(page, [HOME, SCHOOL]);
  29 |     await bw.setAreaLevel('KLN-002', 'Watch');
  30 |     await bw.setAreaLevel('KLN-007', 'Warning');
  31 |     await bw.setAreaLevel('KLN-002', 'Warning');
  32 |     await bw.setAreaLevel('KLN-007', 'Danger');
  33 |     await bw.recordInbox();
  34 |     // TCS: "the subscriber receives a separate push notification for each location (A-01)."
  35 |     await expect.soft(bw.alertsFor(HOME, 'Warning', 'PUSH'), 'push for the Home Warning').toHaveCount(1);
  36 |     await expect.soft(bw.alertsFor(SCHOOL, 'Danger', 'PUSH'), 'push for the School Danger').toHaveCount(1);
  37 |   });
  38 | 
  39 |   test('TC-03-014 #3 Danger push shows level, area, 24-hour time, reference number and action', async ({ page }) => {
  40 |     const bw = await openWithPushSubscriber(page, [HOME]);
  41 |     await bw.setAreaLevel('KLN-002', 'Danger');
  42 |     await bw.recordInbox();
  43 |     note('partial observation', 'COULD NOT BE TESTED: the exact 08:15, "Evacuate immediately" and BW-20261208-0001 fixture values, because they cannot be set. The required fields are checked on a real Danger push.');
  44 |     const push = bw.alertsFor(HOME, 'Danger', 'PUSH').locator('.msg');
  45 |     await expect(push, 'the Danger push is received').toHaveCount(1);
  46 |     // TCS: "A Danger push notification shows the level name, the area, the time issued in 24-hour format, the reference number and one recommended action"
  47 |     await expect.soft(push, 'shows the level name').toContainText(/danger/i);
  48 |     await expect.soft(push, 'shows the area').toContainText(HOME);
  49 |     await expect.soft(push, 'shows the 24-hour issue time').toContainText(/\b([01]\d|2[0-3]):[0-5]\d\b/);
> 50 |     await expect.soft(push, 'shows a reference number in the BW-YYYYMMDD-NNNN form').toContainText(/BW-\d{8}-\d{4}/);
     |                                                                                      ^ Error: shows a reference number in the BW-YYYYMMDD-NNNN form
  51 |     await expect.soft(push, 'shows a recommended action').toContainText(/evacuate/i);
  52 |   });
  53 | 
  54 |   test('TC-03-014 #4 Warning missed during 2 hours offline appears after reconnecting', async () => {
  55 |     test.skip(true, 'COULD NOT BE TESTED: no offline/reconnect control, so an alert cannot be missed and then recovered');
  56 |   });
  57 | 
  58 |   test('TC-03-014 #5 tapping the Kelana Town Danger notification opens the alert details page', async ({ page }) => {
  59 |     const bw = await openWithPushSubscriber(page, [HOME]);
  60 |     await bw.setAreaLevel('KLN-002', 'Danger');
  61 |     await bw.recordInbox();
  62 |     const notification = bw.alertsFor(HOME, 'Danger', 'PUSH');
  63 |     test.skip((await notification.count()) !== 1, 'COULD NOT BE TESTED: the Danger notification was not received, so it cannot be tapped');
  64 |     // TCS: "the alert details page opens with the level, area, time issued, recommended action and map (A-47)."
  65 |     await bw.expectTapOpensDetails(notification, 'DANGER', HOME);
  66 |   });
  67 | 
  68 |   test('TC-03-014 #6 Work changes and Home stays Normal, push for Work only', async ({ page }) => {
  69 |     const bw = await openWithPushSubscriber(page, [HOME, WORK]);
  70 |     await bw.setAreaLevel('KLN-002', 'Normal');
  71 |     await bw.setAreaLevel('KLN-006', 'Watch');
  72 |     await bw.setAreaLevel('KLN-006', 'Warning');
  73 |     await bw.recordInbox();
  74 |     // TCS: "a push notification is sent for Work only, and none for Home."
  75 |     await expect.soft(bw.alertsFor(WORK, 'Warning', 'PUSH'), 'push for the Work Warning').toHaveCount(1);
  76 |     await expect.soft(bw.inbox, 'no push for Home').not.toContainText(HOME);
  77 |   });
  78 | 
  79 |   test('TC-03-014 #7 TCOV-03-049 last Warning stays visible during 26 hours offline and syncs on reconnect', async () => {
  80 |     test.skip(true, 'COULD NOT BE TESTED: no offline/reconnect control and no offline banner; a page refresh resets the whole mock');
  81 |   });
  82 | });
  83 | 
```