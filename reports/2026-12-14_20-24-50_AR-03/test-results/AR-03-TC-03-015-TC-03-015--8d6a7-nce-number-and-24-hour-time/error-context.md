# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: AR-03\TC-03-015.spec.ts >> TC-03-015 Verify SMS alerts to individual subscribers are sent only for Warning and Danger, show the required content and cost the subscriber nothing, with Danger sent first near the SMS cap >> TC-03-015 #2 Danger SMS shows level, area, action, reference number and 24-hour time
- Location: tests\AR-03\TC-03-015.spec.ts:26:3

# Error details

```
Error: shows a reference number in the BW-YYYYMMDD-NNNN form

expect(locator).toContainText(expected) failed

Locator: locator('iframe[aria-label="Custom embed"]').contentFrame().locator('#innerFrame').contentFrame().locator('#userHtmlFrame').contentFrame().locator('#inbox').locator('.it').filter({ hasText: /^\s*Danger\s*Kelana Town/i }).filter({ hasText: 'SMS' }).locator('.msg')
Expected pattern: /BW-\d{8}-\d{4}/
Received string:  "SMS (08:01) DANGER alert: Kelana Town. Evacuate now.40 characters, 1 SMS part(s)"
Timeout: 5000ms

Call log:
  - shows a reference number in the BW-YYYYMMDD-NNNN form locator('iframe[aria-label="Custom embed"]').contentFrame().locator('#innerFrame').contentFrame().locator('#userHtmlFrame').contentFrame().locator('#inbox').locator('.it').filter({ hasText: /^\s*Danger\s*Kelana Town/i }).filter({ hasText: 'SMS' }).locator('.msg') with timeout 5000ms
  - waiting for locator('iframe[aria-label="Custom embed"]').contentFrame().locator('#innerFrame').contentFrame().locator('#userHtmlFrame').contentFrame().locator('#inbox').locator('.it').filter({ hasText: /^\s*Danger\s*Kelana Town/i }).filter({ hasText: 'SMS' }).locator('.msg')
    13 × locator resolved to <div class="msg">…</div>
       - unexpected value "SMS (08:01) DANGER alert: Kelana Town. Evacuate now.40 characters, 1 SMS part(s)"

```

```yaml
- text: "SMS (08:01) DANGER alert: Kelana Town. Evacuate now. 40 characters, 1 SMS part(s)"
```

# Test source

```ts
  1  | // TP-03-015 / TC-03-015 - "Partial mock candidate"
  2  | // One individual SMS subscriber for Kelana Town. The dormitory Watch exception belongs to TC-04-006.
  3  | import { test, expect, Page } from '@playwright/test';
  4  | import { BanjirWatch, note, STATIONS } from '../helpers/banjirwatch';
  5  | 
  6  | const AREA = STATIONS['KLN-002'];
  7  | 
  8  | async function openWithSmsSubscriber(page: Page) {
  9  |   const bw = await BanjirWatch.open(page);
  10 |   await bw.clearAllAlerts();
  11 |   await bw.registerSubscriber({ phone: '000-0000001', language: 'English', channel: 'SMS', areas: [AREA] });
  12 |   return bw;
  13 | }
  14 | 
  15 | test.describe('TC-03-015 Verify SMS alerts to individual subscribers are sent only for Warning and Danger, show the required content and cost the subscriber nothing, with Danger sent first near the SMS cap', () => {
  16 |   test('TC-03-015 #1 area changes from Watch to Warning and an SMS is received', async ({ page }) => {
  17 |     const bw = await openWithSmsSubscriber(page);
  18 |     await bw.setAreaLevel('KLN-002', 'Watch');
  19 |     await bw.setAreaLevel('KLN-002', 'Warning');
  20 |     await bw.recordInbox();
  21 |     note('partial observation', 'COULD NOT BE TESTED: receipt on a basic phone with no internet access, because the build has no phone or network fixture');
  22 |     // TCS: "the phone receives an SMS alert (A-48)."
  23 |     await expect(bw.alertsFor(AREA, 'Warning', 'SMS'), 'one SMS for the Warning').toHaveCount(1);
  24 |   });
  25 | 
  26 |   test('TC-03-015 #2 Danger SMS shows level, area, action, reference number and 24-hour time', async ({ page }) => {
  27 |     const bw = await openWithSmsSubscriber(page);
  28 |     await bw.setAreaLevel('KLN-002', 'Danger');
  29 |     await bw.recordInbox();
  30 |     note('partial observation', 'COULD NOT BE TESTED: the exact 14:30, "Evacuate immediately" and BW-20261208-0002 fixture values, because they cannot be set. The required fields are checked on a real Danger SMS.');
  31 |     const sms = bw.alertsFor(AREA, 'Danger', 'SMS').locator('.msg');
  32 |     await expect(sms, 'the Danger SMS is received').toHaveCount(1);
  33 |     // TCS: "A Danger SMS shows the level, the area, the recommended action, the reference number and the 24-hour issue time"
  34 |     await expect.soft(sms, 'shows the level').toContainText(/danger/i);
  35 |     await expect.soft(sms, 'shows the area').toContainText(AREA);
  36 |     await expect.soft(sms, 'shows the recommended action').toContainText(/evacuate/i);
> 37 |     await expect.soft(sms, 'shows a reference number in the BW-YYYYMMDD-NNNN form').toContainText(/BW-\d{8}-\d{4}/);
     |                                                                                     ^ Error: shows a reference number in the BW-YYYYMMDD-NNNN form
  38 |     await expect.soft(sms, 'shows the 24-hour issue time').toContainText(/\b([01]\d|2[0-3]):[0-5]\d\b/);
  39 |   });
  40 | 
  41 |   test('TC-03-015 #3 prepaid credit stays at RM5.00 after an alert SMS', async () => {
  42 |     test.skip(true, 'COULD NOT BE TESTED: the build has no prepaid credit balance');
  43 |   });
  44 | 
  45 |   test('TC-03-015 #4 area changes from Normal to Watch and no SMS is sent', async ({ page }) => {
  46 |     const bw = await openWithSmsSubscriber(page);
  47 |     await bw.setAreaLevel('KLN-002', 'Normal');
  48 |     await bw.setAreaLevel('KLN-002', 'Watch');
  49 |     await bw.recordInbox();
  50 |     // TCS: "no SMS is sent to the individual subscriber (A-48)."
  51 |     await expect(bw.alertsFor(AREA, 'Watch', 'SMS'), 'no SMS for Watch').toHaveCount(0);
  52 |   });
  53 | 
  54 |   test('TC-03-015 #5 TCOV-03-048 Danger SMS is sent before Warning SMS near the 1.5 million cap', async () => {
  55 |     test.skip(true, 'COULD NOT BE TESTED: no SMS budget counter and no handover order log');
  56 |   });
  57 | });
  58 | 
```