# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: AR-03\TC-03-016.spec.ts >> TC-03-016 Verify voice calls are made only for Danger to Voice Call subscribers, play at the slow rate, retry until answered and respond to keys 1 and 2, and announce the 24-hour issue time >> TC-03-016 #6 no voice call when the area changes from Watch to Warning
- Location: tests\AR-03\TC-03-016.spec.ts:41:3

# Error details

```
Error: no voice call for Warning

expect(locator).toHaveCount(expected) failed

Locator:  locator('iframe[aria-label="Custom embed"]').contentFrame().locator('#innerFrame').contentFrame().locator('#userHtmlFrame').contentFrame().locator('#inbox').locator('.it').filter({ hasText: /^\s*Warning\s*Kelana Town/i }).filter({ hasText: 'VOICE' })
Expected: 0
Received: 1
Timeout:  5000ms

Call log:
  - no voice call for Warning locator('iframe[aria-label="Custom embed"]').contentFrame().locator('#innerFrame').contentFrame().locator('#userHtmlFrame').contentFrame().locator('#inbox').locator('.it').filter({ hasText: /^\s*Warning\s*Kelana Town/i }).filter({ hasText: 'VOICE' }) with timeout 5000ms
  - waiting for locator('iframe[aria-label="Custom embed"]').contentFrame().locator('#innerFrame').contentFrame().locator('#userHtmlFrame').contentFrame().locator('#inbox').locator('.it').filter({ hasText: /^\s*Warning\s*Kelana Town/i }).filter({ hasText: 'VOICE' })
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
            - /baseURI: https://www.gstatic.com/atari/embeds/6b9fb607fbf83b07a41b6ce6ec116f1a/intermediate-frame-minified.html?jsh=m%3B%2F_%2Fscs%2Fabc-static%2F_%2Fjs%2Fk%3Dgapi.lb.en.smUXTMp7CeY.O%2Fd%3D1%2Frs%3DAHpOoo_-UMASGI-dbLvJPxfO6N46l3l46A%2Fm%3D__features__&r=492557301
            - iframe [active] [ref=f1e2]:
              - /baseURI: https://1876749383-atari-embeds.googleusercontent.com/embeds/b7d7fb95bf528d1f5c39aace1dd829b8/inner-frame-minified.html?jsh=m%3B%2F_%2Fscs%2Fabc-static%2F_%2Fjs%2Fk%3Dgapi.lb.en.smUXTMp7CeY.O%2Fd%3D1%2Frs%3DAHpOoo_-UMASGI-dbLvJPxfO6N46l3l46A%2Fm%3D__features__
              - iframe [active] [ref=f3e2]:
                - /baseURI: https://1876749383-atari-embeds.googleusercontent.com/embeds/b7d7fb95bf528d1f5c39aace1dd829b8/inner-frame-minified.html?jsh=m%3B%2F_%2Fscs%2Fabc-static%2F_%2Fjs%2Fk%3Dgapi.lb.en.smUXTMp7CeY.O%2Fd%3D1%2Frs%3DAHpOoo_-UMASGI-dbLvJPxfO6N46l3l46A%2Fm%3D__features__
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
                              - option "SMS"
                              - option "Voice call" [selected]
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
                        - generic [ref=f4e36]:
                          - generic [ref=f4e37]:
                            - generic [ref=f4e38]: WARNING
                            - text: Kelana Town
                            - generic [ref=f4e39]:
                              - text: "VOICE (08:02) WARNING alert: Kelana Town. Be ready to move."
                              - generic [ref=f4e40]: "Voice call: message read slowly, repeated once."
                          - generic [ref=f4e41]:
                            - generic [ref=f4e42]: WATCH
                            - text: Kelana Town
                            - generic [ref=f4e43]:
                              - text: "VOICE (08:01) WATCH alert: Kelana Town. Prepare and monitor."
                              - generic [ref=f4e44]: "Voice call: message read slowly, repeated once."
                      - generic [ref=f4e45]:
                        - heading "Flood map" [level=2] [ref=f4e46]
                        - generic [ref=f4e52]: "Last updated: simulated"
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
  1  | // TP-03-016 / TC-03-016 - "Partial mock candidate"
  2  | // "My alerts" shows a VOICE entry as text only; there is no audio, keypad, emergency contact or call attempt control.
  3  | import { test, expect, Page } from '@playwright/test';
  4  | import { BanjirWatch, note, STATIONS } from '../helpers/banjirwatch';
  5  | 
  6  | const AREA = STATIONS['KLN-002'];
  7  | 
  8  | async function openWithSubscriber(page: Page, channel: 'Voice call' | 'SMS') {
  9  |   const bw = await BanjirWatch.open(page);
  10 |   await bw.clearAllAlerts();
  11 |   await bw.registerSubscriber({ phone: '000-0000001', language: 'English', channel, areas: [AREA] });
  12 |   return bw;
  13 | }
  14 | 
  15 | test.describe('TC-03-016 Verify voice calls are made only for Danger to Voice Call subscribers, play at the slow rate, retry until answered and respond to keys 1 and 2, and announce the 24-hour issue time', () => {
  16 |   test('TC-03-016 #1 Voice Call subscriber gets a voice call for Danger', async ({ page }) => {
  17 |     const bw = await openWithSubscriber(page, 'Voice call');
  18 |     await bw.setAreaLevel('KLN-002', 'Danger');
  19 |     await bw.recordInbox();
  20 |     note('partial observation', 'COULD NOT BE TESTED: that a call was really placed, because the build shows a text entry only (no call record or audio)');
  21 |     // TCS: "the subscriber receives an automated voice call."
  22 |     await expect(bw.alertsFor(AREA, 'Danger', 'VOICE'), 'one voice call entry for Danger').toHaveCount(1);
  23 |   });
  24 | 
  25 |   test('TC-03-016 #2 message plays in Bahasa Malaysia, repeated once, with the 24-hour time and logged reference', async () => {
  26 |     test.skip(true, 'COULD NOT BE TESTED: no control to answer the call, no audio and no voice alert log (text alone is not audio proof, TPS TP-03-016)');
  27 |   });
  28 | 
  29 |   test('TC-03-016 #3 no further retries after the first retry is answered', async () => {
  30 |     test.skip(true, 'COULD NOT BE TESTED: no control to answer or ignore a call and no call attempt records');
  31 |   });
  32 | 
  33 |   test('TC-03-016 #4 pressing 1 records that the alert was received', async () => {
  34 |     test.skip(true, 'COULD NOT BE TESTED: no keypad control and no acknowledgement record');
  35 |   });
  36 | 
  37 |   test('TC-03-016 #5 pressing 2 alerts the emergency contact', async () => {
  38 |     test.skip(true, 'COULD NOT BE TESTED: no keypad control and no emergency contact field');
  39 |   });
  40 | 
  41 |   test('TC-03-016 #6 no voice call when the area changes from Watch to Warning', async ({ page }) => {
  42 |     const bw = await openWithSubscriber(page, 'Voice call');
  43 |     await bw.setAreaLevel('KLN-002', 'Watch');
  44 |     await bw.setAreaLevel('KLN-002', 'Warning');
  45 |     await bw.recordInbox();
  46 |     // TCS: "no voice call is made."
> 47 |     await expect(bw.alertsFor(AREA, 'Warning', 'VOICE'), 'no voice call for Warning').toHaveCount(0);
     |                                                                                       ^ Error: no voice call for Warning
  48 |   });
  49 | 
  50 |   test('TC-03-016 #7 SMS-only subscriber gets no voice call for Danger', async ({ page }) => {
  51 |     const bw = await openWithSubscriber(page, 'SMS');
  52 |     await bw.setAreaLevel('KLN-002', 'Danger');
  53 |     await bw.recordInbox();
  54 |     await expect(bw.alertsFor(AREA, 'Danger'), 'precondition: the Danger alert reached this subscriber').toHaveCount(1);
  55 |     // TCS: "no voice call is made."
  56 |     await expect(bw.alertsFor(AREA, 'Danger', 'VOICE'), 'no voice call for an SMS-only subscriber').toHaveCount(0);
  57 |   });
  58 | 
  59 |   test('TC-03-016 #8 message is spoken at 80% of the standard rate', async () => {
  60 |     test.skip(true, 'COULD NOT BE TESTED: no audio to measure the speaking rate');
  61 |   });
  62 | });
  63 | 
```