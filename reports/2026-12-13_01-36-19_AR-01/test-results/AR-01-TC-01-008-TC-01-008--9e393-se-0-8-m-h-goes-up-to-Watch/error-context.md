# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: AR-01\TC-01-008.spec.ts >> TC-01-008 Verify a rise rate above 0.5 m/h raises the alert level by one, including the level 0 and Danger cases, and the 0.4 m/h rule in the interim areas (CR-09-B) >> TC-01-008 #3 Normal with rise 0.8 m/h goes up to Watch
- Location: tests\AR-01\TC-01-008.spec.ts:23:5

# Error details

```
Error: Kelana Town from Normal with rise 0.8 m/h is Watch

expect(locator).toHaveText(expected) failed

Locator: locator('iframe[aria-label="Custom embed"]').contentFrame().locator('#innerFrame').contentFrame().locator('#userHtmlFrame').contentFrame().locator('#sres')
Expected pattern: /^\s*Computed level:\s*Watch\s+for Kelana Town\s*$/i
Received string:  "Computed level: NORMAL for Kelana Town"
Timeout: 5000ms

Call log:
  - Kelana Town from Normal with rise 0.8 m/h is Watch locator('iframe[aria-label="Custom embed"]').contentFrame().locator('#innerFrame').contentFrame().locator('#userHtmlFrame').contentFrame().locator('#sres') with timeout 5000ms
  - waiting for locator('iframe[aria-label="Custom embed"]').contentFrame().locator('#innerFrame').contentFrame().locator('#userHtmlFrame').contentFrame().locator('#sres')
    13 × locator resolved to <div id="sres" class="msg mono">…</div>
       - unexpected value "Computed level: NORMAL for Kelana Town"

```

```yaml
- text: "Computed level: NORMAL for Kelana Town"
```

# Test source

```ts
  1  | // TP-01-008 / TC-01-008 - "Manual or Playwright candidate"
  2  | // Rainfall 10 mm/h, forecast 40 mm. The river level is set first (rise 0), then the rise rate is sent.
  3  | // KLN-002 uses the original 0.5 m/h rule; KLN-003 and KLN-008 use the interim 0.4 m/h rule, set to Watch with 3.2 m.
  4  | import { test, expect } from '@playwright/test';
  5  | import { BanjirWatch, Level, Station, STATIONS } from '../helpers/banjirwatch';
  6  | 
  7  | const ORIGINAL: Station[] = ['KLN-002'];
  8  | const INTERIM: Station[] = ['KLN-003', 'KLN-008'];
  9  | 
  10 | const steps: { name: string; river: number; start: Level; rise: number; level: Level; stations: Station[] }[] = [
  11 |   { name: 'TC-01-008 #1 Watch with rise 0.3 m/h stays Watch', river: 3.5, start: 'Watch', rise: 0.3, level: 'Watch', stations: ORIGINAL },
  12 |   { name: 'TC-01-008 #2 Watch with rise 0.8 m/h goes up to Warning', river: 3.5, start: 'Watch', rise: 0.8, level: 'Warning', stations: ORIGINAL },
  13 |   { name: 'TC-01-008 #3 Normal with rise 0.8 m/h goes up to Watch', river: 2.0, start: 'Normal', rise: 0.8, level: 'Watch', stations: ORIGINAL },
  14 |   { name: 'TC-01-008 #4 Danger with rise 0.8 m/h stays Danger', river: 6.0, start: 'Danger', rise: 0.8, level: 'Danger', stations: ORIGINAL },
  15 |   { name: 'TC-01-008 #5 Watch with rise 0.5 m/h stays Watch', river: 3.5, start: 'Watch', rise: 0.5, level: 'Watch', stations: ORIGINAL },
  16 |   { name: 'TC-01-008 #6 Watch with rise 0.6 m/h goes up to Warning', river: 3.5, start: 'Watch', rise: 0.6, level: 'Warning', stations: ORIGINAL },
  17 |   { name: 'TC-01-008 #7 TCOV-01-080 both interim areas at Watch with rise 0.4 m/h do not change', river: 3.2, start: 'Watch', rise: 0.4, level: 'Watch', stations: INTERIM },
  18 |   { name: 'TC-01-008 #8 TCOV-01-081 both interim areas at Watch with rise 0.5 m/h go up to Warning', river: 3.2, start: 'Watch', rise: 0.5, level: 'Warning', stations: INTERIM },
  19 | ];
  20 | 
  21 | test.describe('TC-01-008 Verify a rise rate above 0.5 m/h raises the alert level by one, including the level 0 and Danger cases, and the 0.4 m/h rule in the interim areas (CR-09-B)', () => {
  22 |   for (const s of steps) {
  23 |     test(s.name, async ({ page }) => {
  24 |       const bw = await BanjirWatch.open(page);
  25 |       for (const station of s.stations) {
  26 |         await test.step(`${station} ${STATIONS[station]}: ${s.start} then rise ${s.rise} m/h`, async () => {
  27 |           await bw.clearAllAlerts();
  28 |           const before = await bw.sendReading({ station, river: s.river, rain: 10, rise: 0 });
  29 |           // Prerequisite from TC-01-006 (TPS Set Up 3)
  30 |           test.skip(!bw.levelText(station, s.start).test(before),
  31 |             `COULD NOT BE TESTED: ${STATIONS[station]} could not be set to ${s.start} first (response: ${before})`);
  32 | 
  33 |           await bw.sendReading({ station, river: s.river, rain: 10, rise: s.rise });
  34 |           // TCS: the level stays, or goes up by one, to the level given for this step.
  35 |           await expect.soft(bw.sensorResponse, `${STATIONS[station]} from ${s.start} with rise ${s.rise} m/h is ${s.level}`)
> 36 |             .toHaveText(bw.levelText(station, s.level));
     |              ^ Error: Kelana Town from Normal with rise 0.8 m/h is Watch
  37 |           await bw.recordDashboard();
  38 |         });
  39 |       }
  40 |     });
  41 |   }
  42 | });
  43 | 
```