# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: AR-01\TC-01-006.spec.ts >> TC-01-006 Verify the river level sets the correct alert level, including the interim thresholds in Taman Sri Kelana and Riverside Heights (CR-09-B) >> TC-01-006 #21 TCOV-01-079 both interim areas 4.7 m is Danger
- Location: tests\AR-01\TC-01-006.spec.ts:38:5

# Error details

```
Error: Taman Sri Kelana at 4.7 m is Danger

expect(locator).toHaveText(expected) failed

Locator: locator('iframe[aria-label="Custom embed"]').contentFrame().locator('#innerFrame').contentFrame().locator('#userHtmlFrame').contentFrame().locator('#sres')
Expected pattern: /^\s*Computed level:\s*Danger\s+for Taman Sri Kelana\s*$/i
Received string:  "Computed level: WARNING for Taman Sri Kelana"
Timeout: 5000ms

Call log:
  - Taman Sri Kelana at 4.7 m is Danger locator('iframe[aria-label="Custom embed"]').contentFrame().locator('#innerFrame').contentFrame().locator('#userHtmlFrame').contentFrame().locator('#sres') with timeout 5000ms
  - waiting for locator('iframe[aria-label="Custom embed"]').contentFrame().locator('#innerFrame').contentFrame().locator('#userHtmlFrame').contentFrame().locator('#sres')
    13 × locator resolved to <div id="sres" class="msg mono">…</div>
       - unexpected value "Computed level: WARNING for Taman Sri Kelana"

```

```yaml
- text: "Computed level: WARNING for Taman Sri Kelana"
```

```
Error: Riverside Heights at 4.7 m is Danger

expect(locator).toHaveText(expected) failed

Locator: locator('iframe[aria-label="Custom embed"]').contentFrame().locator('#innerFrame').contentFrame().locator('#userHtmlFrame').contentFrame().locator('#sres')
Expected pattern: /^\s*Computed level:\s*Danger\s+for Riverside Heights\s*$/i
Received string:  "Computed level: WARNING for Riverside Heights"
Timeout: 5000ms

Call log:
  - Riverside Heights at 4.7 m is Danger locator('iframe[aria-label="Custom embed"]').contentFrame().locator('#innerFrame').contentFrame().locator('#userHtmlFrame').contentFrame().locator('#sres') with timeout 5000ms
  - waiting for locator('iframe[aria-label="Custom embed"]').contentFrame().locator('#innerFrame').contentFrame().locator('#userHtmlFrame').contentFrame().locator('#sres')
    13 × locator resolved to <div id="sres" class="msg mono">…</div>
       - unexpected value "Computed level: WARNING for Riverside Heights"

```

```yaml
- text: "Computed level: WARNING for Riverside Heights"
```

# Test source

```ts
  1  | // TP-01-006 / TC-01-006 - "Manual or Playwright candidate"
  2  | // TD-01-C: rainfall 10 mm/h, rise 0 m/h, forecast 40 mm, Sensor working checked.
  3  | // KLN-002 uses the original thresholds. The TPS runs every interim value separately in KLN-003 and KLN-008.
  4  | import { test, expect } from '@playwright/test';
  5  | import { BanjirWatch, Level, Station, STATIONS } from '../helpers/banjirwatch';
  6  | 
  7  | const ORIGINAL: Station[] = ['KLN-002'];
  8  | const INTERIM: Station[] = ['KLN-003', 'KLN-008'];
  9  | 
  10 | const steps: { name: string; river: number; level: Level; stations: Station[] }[] = [
  11 |   // Original thresholds, Kelana Town
  12 |   { name: 'TC-01-006 #1 Kelana Town 2.0 m is Normal', river: 2.0, level: 'Normal', stations: ORIGINAL },
  13 |   { name: 'TC-01-006 #2 Kelana Town 3.5 m is Watch', river: 3.5, level: 'Watch', stations: ORIGINAL },
  14 |   { name: 'TC-01-006 #3 Kelana Town 4.5 m is Warning', river: 4.5, level: 'Warning', stations: ORIGINAL },
  15 |   { name: 'TC-01-006 #4 Kelana Town 6.0 m is Danger', river: 6.0, level: 'Danger', stations: ORIGINAL },
  16 |   { name: 'TC-01-006 #5 Kelana Town 2.9 m is Normal', river: 2.9, level: 'Normal', stations: ORIGINAL },
  17 |   { name: 'TC-01-006 #6 Kelana Town 3.0 m is Watch', river: 3.0, level: 'Watch', stations: ORIGINAL },
  18 |   { name: 'TC-01-006 #7 Kelana Town 3.9 m is Watch', river: 3.9, level: 'Watch', stations: ORIGINAL },
  19 |   { name: 'TC-01-006 #8 Kelana Town 4.0 m is Warning', river: 4.0, level: 'Warning', stations: ORIGINAL },
  20 |   { name: 'TC-01-006 #9 Kelana Town 4.9 m is Warning', river: 4.9, level: 'Warning', stations: ORIGINAL },
  21 |   { name: 'TC-01-006 #10 Kelana Town 5.0 m is Danger', river: 5.0, level: 'Danger', stations: ORIGINAL },
  22 |   // Interim thresholds (CR-09-B)
  23 |   { name: 'TC-01-006 #11 TCOV-01-069 Taman Sri Kelana 2.0 m is Normal (also Riverside Heights)', river: 2.0, level: 'Normal', stations: INTERIM },
  24 |   { name: 'TC-01-006 #12 TCOV-01-070 Taman Sri Kelana 3.2 m is Watch (also Riverside Heights)', river: 3.2, level: 'Watch', stations: INTERIM },
  25 |   { name: 'TC-01-006 #13 TCOV-01-071 Riverside Heights 4.2 m is Warning (also Taman Sri Kelana)', river: 4.2, level: 'Warning', stations: INTERIM },
  26 |   { name: 'TC-01-006 #14 TCOV-01-072 Riverside Heights 5.5 m is Danger (also Taman Sri Kelana)', river: 5.5, level: 'Danger', stations: INTERIM },
  27 |   { name: 'TC-01-006 #15 TCOV-01-073 Kelana Town 2.7 m stays Normal', river: 2.7, level: 'Normal', stations: ORIGINAL },
  28 |   { name: 'TC-01-006 #16 TCOV-01-074 both interim areas 2.6 m is Normal', river: 2.6, level: 'Normal', stations: INTERIM },
  29 |   { name: 'TC-01-006 #17 TCOV-01-075 both interim areas 2.7 m is Watch', river: 2.7, level: 'Watch', stations: INTERIM },
  30 |   { name: 'TC-01-006 #18 TCOV-01-076 both interim areas 3.6 m is Watch', river: 3.6, level: 'Watch', stations: INTERIM },
  31 |   { name: 'TC-01-006 #19 TCOV-01-077 both interim areas 3.7 m is Warning', river: 3.7, level: 'Warning', stations: INTERIM },
  32 |   { name: 'TC-01-006 #20 TCOV-01-078 both interim areas 4.6 m is Warning', river: 4.6, level: 'Warning', stations: INTERIM },
  33 |   { name: 'TC-01-006 #21 TCOV-01-079 both interim areas 4.7 m is Danger', river: 4.7, level: 'Danger', stations: INTERIM },
  34 | ];
  35 | 
  36 | test.describe('TC-01-006 Verify the river level sets the correct alert level, including the interim thresholds in Taman Sri Kelana and Riverside Heights (CR-09-B)', () => {
  37 |   for (const s of steps) {
  38 |     test(s.name, async ({ page }) => {
  39 |       const bw = await BanjirWatch.open(page);
  40 |       for (const station of s.stations) {
  41 |         await test.step(`${station} ${STATIONS[station]} at ${s.river.toFixed(1)} m`, async () => {
  42 |           await bw.clearAllAlerts();
  43 |           await bw.sendReading({ station, river: s.river, rain: 10, rise: 0 });
  44 |           // TCS: "The alert level is <level>." Soft, so the second interim area is still recorded if the first fails.
  45 |           await expect.soft(bw.sensorResponse, `${STATIONS[station]} at ${s.river.toFixed(1)} m is ${s.level}`)
> 46 |             .toHaveText(bw.levelText(station, s.level));
     |              ^ Error: Riverside Heights at 4.7 m is Danger
  47 |           await bw.recordDashboard(); // a pending Danger is not approved (TPS Set Up 8)
  48 |         });
  49 |       }
  50 |     });
  51 |   }
  52 | });
  53 | 
```