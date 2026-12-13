# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: AR-01\TC-01-007.spec.ts >> TC-01-007 Verify the rainfall sets the correct alert level. >> TC-01-007 #8 rainfall 50 mm/h is Warning
- Location: tests\AR-01\TC-01-007.spec.ts:21:5

# Error details

```
Error: rainfall 50 mm/h is Warning

expect(locator).toHaveText(expected) failed

Locator: locator('iframe[aria-label="Custom embed"]').contentFrame().locator('#innerFrame').contentFrame().locator('#userHtmlFrame').contentFrame().locator('#sres')
Expected pattern: /^\s*Computed level:\s*Warning\s+for Kelana Town\s*$/i
Received string:  "Computed level: WATCH for Kelana Town"
Timeout: 5000ms

Call log:
  - rainfall 50 mm/h is Warning locator('iframe[aria-label="Custom embed"]').contentFrame().locator('#innerFrame').contentFrame().locator('#userHtmlFrame').contentFrame().locator('#sres') with timeout 5000ms
  - waiting for locator('iframe[aria-label="Custom embed"]').contentFrame().locator('#innerFrame').contentFrame().locator('#userHtmlFrame').contentFrame().locator('#sres')
    13 × locator resolved to <div id="sres" class="msg mono">…</div>
       - unexpected value "Computed level: WATCH for Kelana Town"

```

```yaml
- text: "Computed level: WATCH for Kelana Town"
```

# Test source

```ts
  1  | // TP-01-007 / TC-01-007 - "Manual or Playwright candidate"
  2  | // KLN-002 Kelana Town, river 2.0 m, rise 0 m/h, forecast 40 mm, Sensor working checked.
  3  | import { test, expect } from '@playwright/test';
  4  | import { BanjirWatch, Level } from '../helpers/banjirwatch';
  5  | 
  6  | const steps: { name: string; rain: number; level: Level }[] = [
  7  |   { name: 'TC-01-007 #1 rainfall 10 mm/h is Normal', rain: 10, level: 'Normal' },
  8  |   { name: 'TC-01-007 #2 rainfall 40 mm/h is Watch', rain: 40, level: 'Watch' },
  9  |   { name: 'TC-01-007 #3 rainfall 60 mm/h is Warning', rain: 60, level: 'Warning' },
  10 |   { name: 'TC-01-007 #4 rainfall 100 mm/h is Danger', rain: 100, level: 'Danger' },
  11 |   { name: 'TC-01-007 #5 rainfall 29 mm/h is Normal', rain: 29, level: 'Normal' },
  12 |   { name: 'TC-01-007 #6 rainfall 30 mm/h is Watch', rain: 30, level: 'Watch' },
  13 |   { name: 'TC-01-007 #7 rainfall 49 mm/h is Watch', rain: 49, level: 'Watch' },
  14 |   { name: 'TC-01-007 #8 rainfall 50 mm/h is Warning', rain: 50, level: 'Warning' },
  15 |   { name: 'TC-01-007 #9 rainfall 69 mm/h is Warning', rain: 69, level: 'Warning' },
  16 |   { name: 'TC-01-007 #10 rainfall 70 mm/h is Danger', rain: 70, level: 'Danger' },
  17 | ];
  18 | 
  19 | test.describe('TC-01-007 Verify the rainfall sets the correct alert level.', () => {
  20 |   for (const s of steps) {
  21 |     test(s.name, async ({ page }) => {
  22 |       const bw = await BanjirWatch.open(page);
  23 |       await bw.clearAllAlerts();
  24 |       await bw.sendReading({ station: 'KLN-002', river: 2.0, rain: s.rain, rise: 0 });
  25 |       // TCS: "The alert level is <level>."
> 26 |       await expect.soft(bw.sensorResponse, `rainfall ${s.rain} mm/h is ${s.level}`).toHaveText(bw.levelText('KLN-002', s.level));
     |                                                                                     ^ Error: rainfall 50 mm/h is Warning
  27 |       await bw.recordDashboard();
  28 |     });
  29 |   }
  30 | });
  31 | 
```