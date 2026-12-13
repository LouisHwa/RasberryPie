# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: AR-01\TC-01-005.spec.ts >> TC-01-005 Verify a station with no reading for 15 minutes is marked faulty and maintenance is alerted. >> TC-01-005 #2 20 minutes without a reading, station is marked faulty
- Location: tests\AR-01\TC-01-005.spec.ts:14:3

# Error details

```
Error: station is marked faulty after 20 minutes of silence

expect(received).toMatch(expected)

Expected pattern: /faulty|NO[_ ]DATA/i
Received string:  "Sensors response: Computed level: NORMAL for Kelana Town
Audit log: 08:00 All alerts cleared"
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
            - /baseURI: https://www.gstatic.com/atari/embeds/6b9fb607fbf83b07a41b6ce6ec116f1a/intermediate-frame-minified.html?jsh=m%3B%2F_%2Fscs%2Fabc-static%2F_%2Fjs%2Fk%3Dgapi.lb.en.smUXTMp7CeY.O%2Fd%3D1%2Frs%3DAHpOoo_-UMASGI-dbLvJPxfO6N46l3l46A%2Fm%3D__features__&r=47100684
            - iframe [active] [ref=f1e2]:
              - /baseURI: https://299996506-atari-embeds.googleusercontent.com/embeds/b7d7fb95bf528d1f5c39aace1dd829b8/inner-frame-minified.html?jsh=m%3B%2F_%2Fscs%2Fabc-static%2F_%2Fjs%2Fk%3Dgapi.lb.en.smUXTMp7CeY.O%2Fd%3D1%2Frs%3DAHpOoo_-UMASGI-dbLvJPxfO6N46l3l46A%2Fm%3D__features__
              - iframe [active] [ref=f3e2]:
                - /baseURI: https://299996506-atari-embeds.googleusercontent.com/embeds/b7d7fb95bf528d1f5c39aace1dd829b8/inner-frame-minified.html?jsh=m%3B%2F_%2Fscs%2Fabc-static%2F_%2Fjs%2Fk%3Dgapi.lb.en.smUXTMp7CeY.O%2Fd%3D1%2Frs%3DAHpOoo_-UMASGI-dbLvJPxfO6N46l3l46A%2Fm%3D__features__
                - generic [ref=f4e1]:
                  - banner [ref=f4e2]:
                    - heading "BanjirWatch Build BW-0.9.3-RC1 | Staging" [level=1] [ref=f4e3]
                    - generic [ref=f4e4]: "Sungai Kelana River Basin flood early-warning platform. Simulated time: 08:21"
                  - navigation [ref=f4e5]:
                    - button "Subscriber app" [ref=f4e6] [cursor=pointer]
                    - button "Sensors" [active] [ref=f4e7] [cursor=pointer]
                    - button "SDMU dashboard" [ref=f4e8] [cursor=pointer]
                    - button "Volunteer" [ref=f4e9] [cursor=pointer]
                  - main [ref=f4e10]:
                    - generic [ref=f4e12]:
                      - heading "Sensor simulator" [level=2] [ref=f4e13]
                      - generic [ref=f4e14]: Send a reading as a river or rain station. Each station serves one area.
                      - generic [ref=f4e15]: Station and area
                      - combobox [ref=f4e16]:
                        - option "KLN-001 | Hulu Kelana (rural)"
                        - option "KLN-002 | Kelana Town" [selected]
                        - option "KLN-003 | Taman Sri Kelana"
                        - option "KLN-004 | Bukit Orang Asli Settlement"
                        - option "KLN-005 | Kelana Delta Farmland"
                        - option "KLN-006 | Industrial Park"
                        - option "KLN-007 | Student Hostel Zone"
                        - option "KLN-008 | Riverside Heights"
                      - generic [ref=f4e17]:
                        - generic [ref=f4e18]:
                          - generic [ref=f4e19]: River level (m)
                          - spinbutton [ref=f4e20]: "2"
                        - generic [ref=f4e21]:
                          - generic [ref=f4e22]: Rainfall (mm/h)
                          - spinbutton [ref=f4e23]: "10"
                        - generic [ref=f4e24]:
                          - generic [ref=f4e25]: Rise rate (m/h)
                          - spinbutton [ref=f4e26]: "0"
                        - generic [ref=f4e27]:
                          - generic [ref=f4e28]: 24 h forecast (mm)
                          - spinbutton [ref=f4e29]: "40"
                      - generic [ref=f4e30]:
                        - checkbox "Sensor working" [checked] [ref=f4e31]
                        - text: Sensor working
                      - button "Send reading" [ref=f4e32] [cursor=pointer]
                      - button "Random reading" [ref=f4e33] [cursor=pointer]
                      - generic [ref=f4e34]:
                        - text: "Computed level:"
                        - generic [ref=f4e35]: NORMAL
                        - text: for Kelana Town
        - generic [ref=e42]:
          - button [aria-hidden] [ref=e43] [cursor=pointer]
          - generic:
            - generic [ref=e49]:
              - text: Page updated
              - contentinfo
            - button "Google Sites" [ref=e51] [cursor=pointer]
            - button "Report abuse" [ref=e53] [cursor=pointer]
  - region [ref=e54]
```

# Test source

```ts
  1  | // TP-01-005 / TC-01-005 - "Partial mock candidate"
  2  | // Only the 20-minute step can use "Advance clock 10 minutes" (two clicks). 5, 14 and 15 minutes need a finer clock.
  3  | import { test, expect } from '@playwright/test';
  4  | import { BanjirWatch, note } from '../helpers/banjirwatch';
  5  | 
  6  | const finerClock = (minutes: number) =>
  7  |   `COULD NOT BE TESTED: ${minutes} minutes since the last reading needs a finer clock than "Advance clock 10 minutes"`;
  8  | 
  9  | test.describe('TC-01-005 Verify a station with no reading for 15 minutes is marked faulty and maintenance is alerted.', () => {
  10 |   test('TC-01-005 #1 5 minutes without a reading, station stays working', async () => {
  11 |     test.skip(true, finerClock(5));
  12 |   });
  13 | 
  14 |   test('TC-01-005 #2 20 minutes without a reading, station is marked faulty', async ({ page }) => {
  15 |     const bw = await BanjirWatch.open(page);
  16 |     await bw.clearAllAlerts();
  17 |     await bw.sendReading({ station: 'KLN-002', river: 2.0, rain: 10, rise: 0 });
  18 |     await expect(bw.sensorResponse, 'baseline: the station is working').toHaveText(bw.levelText('KLN-002', 'Normal'));
  19 |     await bw.advanceClock10Minutes(2);
  20 |     await bw.recordDashboard();
  21 |     note('partial observation', 'COULD NOT BE TESTED: maintenance alert, because the build has no maintenance view (TPS ENV-03)');
  22 | 
  23 |     // TCS: "The station is marked faulty and maintenance is alerted."
  24 |     // The build shows a station fault in two places: the Sensors response and the audit log.
  25 |     const audit = await bw.auditLog.innerText();
  26 |     await bw.openView('Sensors');
  27 |     const response = await bw.sensorResponse.innerText();
  28 |     expect(`Sensors response: ${response}\nAudit log: ${audit}`, 'station is marked faulty after 20 minutes of silence')
> 29 |       .toMatch(/faulty|NO[_ ]DATA/i);
     |        ^ Error: station is marked faulty after 20 minutes of silence
  30 |   });
  31 | 
  32 |   test('TC-01-005 #3 14 minutes without a reading, station stays working', async () => {
  33 |     test.skip(true, finerClock(14));
  34 |   });
  35 | 
  36 |   test('TC-01-005 #4 15 minutes without a reading, station is marked faulty', async () => {
  37 |     test.skip(true, finerClock(15));
  38 |   });
  39 | });
  40 | 
```