# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: AR-03\TC-03-015.spec.ts >> TC-03-015 Verify SMS alerts to individual subscribers are sent only for Warning and Danger, show the required content and cost the subscriber nothing, with Danger sent first near the SMS cap >> TC-03-015 #4 area changes from Normal to Watch and no SMS is sent
- Location: tests\AR-03\TC-03-015.spec.ts:45:3

# Error details

```
Error: no SMS for Watch

expect(locator).toHaveCount(expected) failed

Locator:  locator('iframe[aria-label="Custom embed"]').contentFrame().locator('#innerFrame').contentFrame().locator('#userHtmlFrame').contentFrame().locator('#inbox').locator('.it').filter({ hasText: /^\s*Watch\s*Kelana Town/i }).filter({ hasText: 'SMS' })
Expected: 0
Received: 1
Timeout:  5000ms

Call log:
  - no SMS for Watch locator('iframe[aria-label="Custom embed"]').contentFrame().locator('#innerFrame').contentFrame().locator('#userHtmlFrame').contentFrame().locator('#inbox').locator('.it').filter({ hasText: /^\s*Watch\s*Kelana Town/i }).filter({ hasText: 'SMS' }) with timeout 5000ms
  - waiting for locator('iframe[aria-label="Custom embed"]').contentFrame().locator('#innerFrame').contentFrame().locator('#userHtmlFrame').contentFrame().locator('#inbox').locator('.it').filter({ hasText: /^\s*Watch\s*Kelana Town/i }).filter({ hasText: 'SMS' })
    13 × locator resolved to 1 element
       - unexpected value "1"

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
            - /baseURI: https://www.gstatic.com/atari/embeds/6b9fb607fbf83b07a41b6ce6ec116f1a/intermediate-frame-minified.html?jsh=m%3B%2F_%2Fscs%2Fabc-static%2F_%2Fjs%2Fk%3Dgapi.lb.en.smUXTMp7CeY.O%2Fd%3D1%2Frs%3DAHpOoo_-UMASGI-dbLvJPxfO6N46l3l46A%2Fm%3D__features__&r=584878455
            - iframe [active] [ref=f1e2]:
              - /baseURI: https://1375567906-atari-embeds.googleusercontent.com/embeds/b7d7fb95bf528d1f5c39aace1dd829b8/inner-frame-minified.html?jsh=m%3B%2F_%2Fscs%2Fabc-static%2F_%2Fjs%2Fk%3Dgapi.lb.en.smUXTMp7CeY.O%2Fd%3D1%2Frs%3DAHpOoo_-UMASGI-dbLvJPxfO6N46l3l46A%2Fm%3D__features__
              - iframe [active] [ref=f3e2]:
                - /baseURI: https://1375567906-atari-embeds.googleusercontent.com/embeds/b7d7fb95bf528d1f5c39aace1dd829b8/inner-frame-minified.html?jsh=m%3B%2F_%2Fscs%2Fabc-static%2F_%2Fjs%2Fk%3Dgapi.lb.en.smUXTMp7CeY.O%2Fd%3D1%2Frs%3DAHpOoo_-UMASGI-dbLvJPxfO6N46l3l46A%2Fm%3D__features__
                - generic [ref=f4e1]:
                  - banner [ref=f4e2]:
                    - heading "BanjirWatch Build BW-0.9.3-RC1 | Staging" [level=1] [ref=f4e3]
                    - generic [ref=f4e4]: "Sungai Kelana River Basin flood early-warning platform. Simulated time: 08:02"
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
                              - option "Push notification"
                              - option "SMS" [selected]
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
                          - generic [ref=f4e38]: WATCH
                          - text: Kelana Town
                          - generic [ref=f4e39]:
                            - text: "SMS (08:02) WATCH alert: Kelana Town. Prepare and monitor."
                            - generic [ref=f4e40]: 46 characters, 1 SMS part(s)
                      - generic [ref=f4e41]:
                        - heading "Flood map" [level=2] [ref=f4e42]
                        - generic [ref=f4e48]: "Last updated: simulated"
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
  37 |     await expect.soft(sms, 'shows a reference number in the BW-YYYYMMDD-NNNN form').toContainText(/BW-\d{8}-\d{4}/);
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
> 51 |     await expect(bw.alertsFor(AREA, 'Watch', 'SMS'), 'no SMS for Watch').toHaveCount(0);
     |                                                                          ^ Error: no SMS for Watch
  52 |   });
  53 | 
  54 |   test('TC-03-015 #5 TCOV-03-048 Danger SMS is sent before Warning SMS near the 1.5 million cap', async () => {
  55 |     test.skip(true, 'COULD NOT BE TESTED: no SMS budget counter and no handover order log');
  56 |   });
  57 | });
  58 | 
```