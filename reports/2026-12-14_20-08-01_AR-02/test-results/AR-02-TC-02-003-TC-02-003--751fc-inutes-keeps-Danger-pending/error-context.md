# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: AR-02\TC-02-003.spec.ts >> TC-02-003 Verify automatic release after 10 minutes with two confirming stations and two missed officer calls, no automatic release at 9 minutes, and the Reply 1 fallback with an interim Warning and the supervisor’s 5-minute decision >> TC-02-003 #6 TCOV-02-024 one confirming station and no reply for 10 minutes keeps Danger pending
- Location: tests\AR-02\TC-02-003.spec.ts:24:3

# Error details

```
Error: Danger is not automatically released

expect(locator).not.toContainText(expected) failed

Locator: locator('iframe[aria-label="Custom embed"]').contentFrame().locator('#innerFrame').contentFrame().locator('#userHtmlFrame').contentFrame().locator('#iss')
Expected substring: not "DANGER"
Received string: "DANGER Taman Sri Kelana | 08:11 | auto-release after timeout"
Timeout: 5000ms

Call log:
  - Danger is not automatically released locator('iframe[aria-label="Custom embed"]').contentFrame().locator('#innerFrame').contentFrame().locator('#userHtmlFrame').contentFrame().locator('#iss') with timeout 5000ms
  - waiting for locator('iframe[aria-label="Custom embed"]').contentFrame().locator('#innerFrame').contentFrame().locator('#userHtmlFrame').contentFrame().locator('#iss')
    13 × locator resolved to <div id="iss" class="sub">…</div>
       - unexpected value "DANGER Taman Sri Kelana | 08:11 | auto-release after timeout"

```

```yaml
- text: DANGER Taman Sri Kelana | 08:11 | auto-release after timeout
```

```
Error: the draft stays pending

expect(locator).toContainText(expected) failed

Locator: locator('iframe[aria-label="Custom embed"]').contentFrame().locator('#innerFrame').contentFrame().locator('#userHtmlFrame').contentFrame().locator('#pend')
Expected substring: "DANGER"
Received string:    "None."
Timeout: 5000ms

Call log:
  - the draft stays pending locator('iframe[aria-label="Custom embed"]').contentFrame().locator('#innerFrame').contentFrame().locator('#userHtmlFrame').contentFrame().locator('#pend') with timeout 5000ms
  - waiting for locator('iframe[aria-label="Custom embed"]').contentFrame().locator('#innerFrame').contentFrame().locator('#userHtmlFrame').contentFrame().locator('#pend')
    13 × locator resolved to <div id="pend" class="sub">None.</div>
       - unexpected value "None."

```

```yaml
- text: None.
```

```
Error: the interim Warning is issued for the target area

expect(locator).toContainText(expected) failed

Locator: locator('iframe[aria-label="Custom embed"]').contentFrame().locator('#innerFrame').contentFrame().locator('#userHtmlFrame').contentFrame().locator('#iss')
Expected substring: "WARNING Taman Sri Kelana"
Received string:    "DANGER Taman Sri Kelana | 08:11 | auto-release after timeout"
Timeout: 5000ms

Call log:
  - the interim Warning is issued for the target area locator('iframe[aria-label="Custom embed"]').contentFrame().locator('#innerFrame').contentFrame().locator('#userHtmlFrame').contentFrame().locator('#iss') with timeout 5000ms
  - waiting for locator('iframe[aria-label="Custom embed"]').contentFrame().locator('#innerFrame').contentFrame().locator('#userHtmlFrame').contentFrame().locator('#iss')
    13 × locator resolved to <div id="iss" class="sub">…</div>
       - unexpected value "DANGER Taman Sri Kelana | 08:11 | auto-release after timeout"

```

```yaml
- text: DANGER Taman Sri Kelana | 08:11 | auto-release after timeout
```

# Test source

```ts
  1  | // TP-02-003 / TC-02-003 - "Additional simulation required for full CR-09 rule"
  2  | // Step 4 is obsolete (TCOV-02-015) and is not scripted. Only step 6 can be set up with visible controls:
  3  | // one confirming station and no officer reply for exactly 10 minutes ("Advance clock 10 minutes" once).
  4  | import { test, expect } from '@playwright/test';
  5  | import { BanjirWatch, note, STATIONS } from '../helpers/banjirwatch';
  6  | 
  7  | test.describe('TC-02-003 Verify automatic release after 10 minutes with two confirming stations and two missed officer calls, no automatic release at 9 minutes, and the Reply 1 fallback with an interim Warning and the supervisor’s 5-minute decision', () => {
  8  |   test('TC-02-003 #1 two stations confirm and two missed calls, alert moves to Issued', async () => {
  9  |     test.skip(true, 'COULD NOT BE TESTED: no officer call log or call simulator to create the two missed calls, and no area adjacency settings');
  10 |   });
  11 | 
  12 |   test('TC-02-003 #2 automatic release after 10 minutes with two stations and two missed calls', async () => {
  13 |     test.skip(true, 'COULD NOT BE TESTED: no officer call log or call simulator to create two missed calls 2 minutes apart');
  14 |   });
  15 | 
  16 |   test('TC-02-003 #3 no release at 9 minutes', async () => {
  17 |     test.skip(true, 'COULD NOT BE TESTED: 9 minutes needs a finer clock than "Advance clock 10 minutes", and missed calls cannot be created');
  18 |   });
  19 | 
  20 |   test('TC-02-003 #5 TCOV-02-023 one missed call does not release Danger', async () => {
  21 |     test.skip(true, 'COULD NOT BE TESTED: no officer call log or call simulator to create exactly one missed call');
  22 |   });
  23 | 
  24 |   test('TC-02-003 #6 TCOV-02-024 one confirming station and no reply for 10 minutes keeps Danger pending', async ({ page }) => {
  25 |     const bw = await BanjirWatch.open(page);
  26 |     const area = STATIONS['KLN-003'];
  27 |     await bw.clearAllAlerts();
  28 |     await bw.sendReading({ station: 'KLN-003', river: 2.5, rain: 80, rise: 0 });
  29 |     await bw.openView('SDMU dashboard');
  30 |     test.skip(!(await bw.pending.innerText()).includes('DANGER'), 'COULD NOT BE TESTED: no pending Danger draft was created (see TC-02-001 #1)');
  31 |     await bw.recordDashboard();
  32 |     await bw.advanceClock10Minutes();
  33 |     await bw.recordDashboard();
  34 |     note('partial observation', 'COULD NOT BE TESTED: supervisor contact and its audit details, because the build has no supervisor or contact records');
  35 | 
  36 |     // TCS: "Danger is not automatically released; the draft stays pending. ... the configured interim Warning goes only to the target area"
  37 |     await expect.soft(bw.issued, 'Danger is not automatically released').not.toContainText('DANGER');
  38 |     await expect.soft(bw.pending, 'the draft stays pending').toContainText('DANGER');
> 39 |     await expect.soft(bw.issued, 'the interim Warning is issued for the target area').toContainText(`WARNING ${area}`);
     |                                                                                       ^ Error: the interim Warning is issued for the target area
  40 |   });
  41 | 
  42 |   test('TC-02-003 #7 TCOV-02-025 supervisor approves at 3 minutes', async () => {
  43 |     test.skip(true, 'COULD NOT BE TESTED: no supervisor account, and 3 minutes needs a finer clock than "Advance clock 10 minutes"');
  44 |   });
  45 | 
  46 |   test('TC-02-003 #8 TCOV-02-026 no supervisor reply in 5 minutes escalates to the next supervisor', async () => {
  47 |     test.skip(true, 'COULD NOT BE TESTED: no supervisor accounts, and 5 minutes needs a finer clock than "Advance clock 10 minutes"');
  48 |   });
  49 | });
  50 | 
```