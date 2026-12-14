# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: AR-07\TC-07-001.spec.ts >> TC-07-001 Verify the 3-location limit, channel and language preferences, registration channels and unsubscribe deletion. >> TC-07-001 #4 unsubscribe deletes personal details and keeps only anonymised records
- Location: tests\AR-07\TC-07-001.spec.ts:50:3

# Error details

```
Error: the phone number is deleted from the kept records

expect(locator).not.toContainText(expected) failed

Locator: locator('iframe[aria-label="Custom embed"]').contentFrame().locator('#innerFrame').contentFrame().locator('#userHtmlFrame').contentFrame().locator('#log')
Expected substring: not "000-0000001"
Received string: "08:01 Subscriber removed (delivery log retained: 000-0000001)08:01 Alert issued: WATCH for Industrial Park (auto)08:00 All alerts cleared"
Timeout: 5000ms

Call log:
  - the phone number is deleted from the kept records locator('iframe[aria-label="Custom embed"]').contentFrame().locator('#innerFrame').contentFrame().locator('#userHtmlFrame').contentFrame().locator('#log') with timeout 5000ms
  - waiting for locator('iframe[aria-label="Custom embed"]').contentFrame().locator('#innerFrame').contentFrame().locator('#userHtmlFrame').contentFrame().locator('#log')
    13 × locator resolved to <div id="log" class="mono sub">…</div>
       - unexpected value "08:01 Subscriber removed (delivery log retained: 000-0000001)08:01 Alert issued: WATCH for Industrial Park (auto)08:00 All alerts cleared"

```

```yaml
- text: "08:01 Subscriber removed (delivery log retained: 000-0000001) 08:01 Alert issued: WATCH for Industrial Park (auto) 08:00 All alerts cleared"
```

# Test source

```ts
  1  | // TP-07-001 / TC-07-001 - no label in the TPS; automated where the visible controls support the step
  2  | // Home = Kelana Town, Work = Industrial Park, School = Student Hostel Zone. Dummy subscriber only (ENV-02).
  3  | import { test, expect } from '@playwright/test';
  4  | import { BanjirWatch, note, STATIONS } from '../helpers/banjirwatch';
  5  | 
  6  | const PHONE = '000-0000001';
  7  | const HOME = STATIONS['KLN-002'];
  8  | const WORK = STATIONS['KLN-006'];
  9  | const SCHOOL = STATIONS['KLN-007'];
  10 | 
  11 | test.describe('TC-07-001 Verify the 3-location limit, channel and language preferences, registration channels and unsubscribe deletion.', () => {
  12 |   test('TC-07-001 #1 three locations are saved and a Watch push arrives for Work', async ({ page }) => {
  13 |     const bw = await BanjirWatch.open(page);
  14 |     await bw.clearAllAlerts();
  15 |     await bw.registerSubscriber({ phone: PHONE, language: 'English', channel: 'Push notification', areas: [HOME, WORK, SCHOOL] });
  16 |     await bw.setAreaLevel('KLN-006', 'Watch');
  17 |     await bw.recordInbox();
  18 |     // TCS: "all 3 locations are saved and a push alert arrives for Work (A-01)."
  19 |     await expect.soft(bw.savedLocations.locator('.it'), 'all 3 locations are saved')
  20 |       .toHaveText([new RegExp(HOME), new RegExp(WORK), new RegExp(SCHOOL)]);
  21 |     await expect.soft(bw.alertsFor(WORK, 'Watch', 'PUSH'), 'push alert for Work').toHaveCount(1);
  22 |   });
  23 | 
  24 |   test('TC-07-001 #2 Push + SMS and English are saved and later alerts follow them', async ({ page }) => {
  25 |     const bw = await BanjirWatch.open(page);
  26 |     await bw.clearAllAlerts();
  27 |     await bw.openView('Subscriber app');
  28 |     const channel = bw.app.locator('#ch');
  29 |     note('evidence', `Channel options: ${(await channel.locator('option').allInnerTexts()).join(', ')}`);
  30 |     await bw.app.locator('#ph').fill(PHONE);
  31 |     await bw.app.locator('#lg').selectOption({ label: 'English' });
  32 |     const chosen = await channel.selectOption([{ label: 'Push notification' }, { label: 'SMS' }]);
  33 |     await bw.app.getByRole('button', { name: 'Register', exact: true }).click(); // the build saves preferences with Register
  34 |     await expect(bw.app.locator('#regs'), 'the preferences are submitted').toHaveText(`Registered ${PHONE}`);
  35 |     await bw.app.locator('#la').selectOption({ label: HOME });
  36 |     await bw.app.getByRole('button', { name: 'Add location', exact: true }).click();
  37 |     await bw.setAreaLevel('KLN-002', 'Warning');
  38 |     await bw.recordInbox();
  39 |     // TCS: "preferences are saved to the profile and subsequent alerts follow the chosen channels and language."
  40 |     expect.soft(chosen, 'Push and SMS can both be selected').toHaveLength(2);
  41 |     await expect.soft(bw.alertsFor(HOME, 'Warning', 'PUSH'), 'the alert arrives by push').toHaveCount(1);
  42 |     await expect.soft(bw.alertsFor(HOME, 'Warning', 'SMS'), 'the alert arrives by SMS').toHaveCount(1);
  43 |     await expect.soft(bw.alertsFor(HOME, 'Warning').first(), 'the alert is in English').toContainText('WARNING alert');
  44 |   });
  45 | 
  46 |   test('TC-07-001 #3 registration by app, USSD *123# and call centre', async () => {
  47 |     test.skip(true, 'COULD NOT BE TESTED: the build has no USSD *123# or call centre agent view, so "all three registration channels" cannot be checked (app registration is exercised in TC-07-001 #1)');
  48 |   });
  49 | 
  50 |   test('TC-07-001 #4 unsubscribe deletes personal details and keeps only anonymised records', async ({ page }) => {
  51 |     const bw = await BanjirWatch.open(page);
  52 |     await bw.clearAllAlerts();
  53 |     await bw.registerSubscriber({ phone: PHONE, language: 'English', channel: 'Push notification', areas: [HOME, WORK, SCHOOL] });
  54 |     await bw.setAreaLevel('KLN-006', 'Watch');
  55 |     await bw.recordInbox();
  56 |     await expect(bw.alertsFor(WORK, 'Watch'), 'precondition: there is alert delivery history').toHaveCount(1);
  57 | 
  58 |     await bw.app.getByRole('button', { name: 'Unsubscribe', exact: true }).click();
  59 |     await expect(bw.app.locator('#regs'), 'the unsubscribe request is processed').toContainText('Unsubscribed');
  60 |     await expect.soft(bw.savedLocations, 'saved locations are deleted').toHaveText('');
  61 |     await bw.recordDashboard();
  62 |     note('partial observation', 'COULD NOT BE TESTED: the subscriber and audit tables themselves, because only the dashboard audit log is visible. The build has no name field.');
  63 |     // TCS: "personal details (name, phone number, saved locations) are deleted while anonymised delivery records stay for audit (A-10)."
  64 |     await expect.soft(bw.auditLog, 'delivery records stay for audit').toContainText(/delivery log retained/i);
> 65 |     await expect.soft(bw.auditLog, 'the phone number is deleted from the kept records').not.toContainText(PHONE);
     |                                                                                             ^ Error: the phone number is deleted from the kept records
  66 |   });
  67 | });
  68 | 
```