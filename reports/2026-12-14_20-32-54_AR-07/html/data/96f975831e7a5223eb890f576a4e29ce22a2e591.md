# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: AR-07\TC-07-001.spec.ts >> TC-07-001 Verify the 3-location limit, channel and language preferences, registration channels and unsubscribe deletion. >> TC-07-001 #2 Push + SMS and English are saved and later alerts follow them
- Location: tests\AR-07\TC-07-001.spec.ts:24:3

# Error details

```
Error: Push and SMS can both be selected

expect(received).toHaveLength(expected)

Expected length: 2
Received length: 1
Received array:  ["push"]
```

```
Error: the alert arrives by SMS

expect(locator).toHaveCount(expected) failed

Locator:  locator('iframe[aria-label="Custom embed"]').contentFrame().locator('#innerFrame').contentFrame().locator('#userHtmlFrame').contentFrame().locator('#inbox').locator('.it').filter({ hasText: /^\s*Warning\s*Kelana Town/i }).filter({ hasText: 'SMS' })
Expected: 1
Received: 0
Timeout:  5000ms

Call log:
  - the alert arrives by SMS locator('iframe[aria-label="Custom embed"]').contentFrame().locator('#innerFrame').contentFrame().locator('#userHtmlFrame').contentFrame().locator('#inbox').locator('.it').filter({ hasText: /^\s*Warning\s*Kelana Town/i }).filter({ hasText: 'SMS' }) with timeout 5000ms
  - waiting for locator('iframe[aria-label="Custom embed"]').contentFrame().locator('#innerFrame').contentFrame().locator('#userHtmlFrame').contentFrame().locator('#inbox').locator('.it').filter({ hasText: /^\s*Warning\s*Kelana Town/i }).filter({ hasText: 'SMS' })
    14 × locator resolved to 0 elements
       - unexpected value "0"

```

# Page snapshot

```yaml
- generic [ref=e1]:
  - generic [ref=e3]:
    - generic:
      - banner
    - generic [ref=e5]:
      - generic:
        - generic:
          - generic:
            - button "Skip to main content"
          - generic:
            - button "Skip to navigation"
      - generic [ref=e8]:
        - banner:
          - link "Group Assignment" [ref=e12] [cursor=pointer]:
            - /url: /view/swe3043/home
        - generic [ref=e15]:
          - main [ref=e25]:
            - heading "Mock Build Information" [level=1] [ref=e26]
          - iframe [active] [ref=e41]:
            - /baseURI: https://www.gstatic.com/atari/embeds/6b9fb607fbf83b07a41b6ce6ec116f1a/intermediate-frame-minified.html?jsh=m%3B%2F_%2Fscs%2Fabc-static%2F_%2Fjs%2Fk%3Dgapi.lb.en.smUXTMp7CeY.O%2Fd%3D1%2Frs%3DAHpOoo_-UMASGI-dbLvJPxfO6N46l3l46A%2Fm%3D__features__&r=109706220
            - iframe [active] [ref=f1e2]:
              - /baseURI: https://893745221-atari-embeds.googleusercontent.com/embeds/b7d7fb95bf528d1f5c39aace1dd829b8/inner-frame-minified.html?jsh=m%3B%2F_%2Fscs%2Fabc-static%2F_%2Fjs%2Fk%3Dgapi.lb.en.smUXTMp7CeY.O%2Fd%3D1%2Frs%3DAHpOoo_-UMASGI-dbLvJPxfO6N46l3l46A%2Fm%3D__features__
              - iframe [active] [ref=f3e2]:
                - /baseURI: https://893745221-atari-embeds.googleusercontent.com/embeds/b7d7fb95bf528d1f5c39aace1dd829b8/inner-frame-minified.html?jsh=m%3B%2F_%2Fscs%2Fabc-static%2F_%2Fjs%2Fk%3Dgapi.lb.en.smUXTMp7CeY.O%2Fd%3D1%2Frs%3DAHpOoo_-UMASGI-dbLvJPxfO6N46l3l46A%2Fm%3D__features__
                - generic [ref=f4e1]:
                  - banner [ref=f4e2]:
                    - heading "BanjirWatch Build BW-0.9.3-RC1 | Staging" [level=1] [ref=f4e3]
                    - generic [ref=f4e4]: "Sungai Kelana River Basin flood early-warning platform. Simulated time: 08:01"
                  - navigation [ref=f4e5]:
                    - button "Subscriber app" [active] [ref=f4e6] [cursor=pointer]
                    - button "Sensors" [ref=f4e7] [cursor=pointer]
                    - button "SDMU dashboard" [ref=f4e8] [cursor=pointer]
                    - button "Volunteer" [ref=f4e9] [cursor=pointer]
                  - main [ref=f4e10]:
                    - generic [ref=f4e11]:
                      - generic [ref=f4e12]:
                        - heading "Subscriber app" [level=2] [ref=f4e13]
                        - generic [ref=f4e14]:
                          - generic [ref=f4e15]:
                            - generic [ref=f4e16]: Mobile number
                            - textbox "e.g. 012-3456789" [ref=f4e17]: 000-0000001
                          - generic [ref=f4e18]:
                            - generic [ref=f4e19]: Language
                            - combobox [ref=f4e20]:
                              - option "English" [selected]
                              - option "Bahasa Malaysia"
                              - option "Mandarin"
                              - option "Tamil"
                              - option "Temuan"
                              - option "Jah Hut"
                          - generic [ref=f4e21]:
                            - generic [ref=f4e22]: Channel
                            - combobox [ref=f4e23]:
                              - option "Push notification" [selected]
                              - option "SMS"
                              - option "Voice call"
                        - button "Register" [ref=f4e24] [cursor=pointer]
                        - button "Unsubscribe" [ref=f4e25] [cursor=pointer]
                        - generic [ref=f4e26]: Registered 000-0000001
                        - generic [ref=f4e27]: Add a location to watch
                        - generic [ref=f4e28]:
                          - combobox [ref=f4e29]:
                            - option "Hulu Kelana (rural)"
                            - option "Kelana Town" [selected]
                            - option "Taman Sri Kelana"
                            - option "Bukit Orang Asli Settlement"
                            - option "Kelana Delta Farmland"
                            - option "Industrial Park"
                            - option "Student Hostel Zone"
                            - option "Riverside Heights"
                          - button "Add location" [ref=f4e30] [cursor=pointer]
                        - generic [ref=f4e32]:
                          - text: Kelana Town
                          - button "Remove" [ref=f4e33] [cursor=pointer]
                      - generic [ref=f4e34]:
                        - heading "My alerts" [level=2] [ref=f4e35]
                        - generic [ref=f4e37]:
                          - generic [ref=f4e38]: WARNING
                          - text: Kelana Town
                          - generic [ref=f4e39]: "PUSH (08:01) WARNING alert: Kelana Town. Be ready to move."
                      - generic [ref=f4e40]:
                        - heading "Flood map" [level=2] [ref=f4e41]
                        - generic [ref=f4e47]: "Last updated: simulated"
        - generic [ref=e43]:
          - button [aria-hidden] [ref=e44] [cursor=pointer]
          - generic:
            - generic [ref=e50]:
              - text: Page updated
              - contentinfo
            - button "Google Sites" [ref=e52] [cursor=pointer]
            - button "Report abuse" [ref=e54] [cursor=pointer]
  - region [ref=e55]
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
> 42 |     await expect.soft(bw.alertsFor(HOME, 'Warning', 'SMS'), 'the alert arrives by SMS').toHaveCount(1);
     |                                                                                         ^ Error: the alert arrives by SMS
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
  65 |     await expect.soft(bw.auditLog, 'the phone number is deleted from the kept records').not.toContainText(PHONE);
  66 |   });
  67 | });
  68 | 
```