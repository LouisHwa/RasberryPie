# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: AR-02\TC-02-007.spec.ts >> TC-02-007 Verify issued and escalated alerts resolve after 30 minutes below Watch and an approved all-clear, and that 29 minutes does not trigger an all-clear proposal. >> TC-02-007 #1 issued alert resolves after 30 minutes below Watch
- Location: tests\AR-02\TC-02-007.spec.ts:12:3

# Error details

```
Error: an all-clear is proposed after 30 minutes below Watch

expect(locator).toContainText(expected) failed

Locator: locator('iframe[aria-label="Custom embed"]').contentFrame().locator('#innerFrame').contentFrame().locator('#userHtmlFrame').contentFrame().locator('section:visible')
Timeout: 5000ms
Expected pattern: /all[- ]clear/i
Received string:  "SDMU officer dashboard
Advance clock 10 minutesClear all alerts
Danger alerts awaiting approvalNone.
Issued alertsWARNING Kelana Town | 08:01 | auto
Volunteer reportsNone.
Audit log08:01 Alert issued: WARNING for Kelana Town (auto)08:00 All alerts cleared"

Call log:
  - an all-clear is proposed after 30 minutes below Watch locator('iframe[aria-label="Custom embed"]').contentFrame().locator('#innerFrame').contentFrame().locator('#userHtmlFrame').contentFrame().locator('section:visible') with timeout 5000ms
  - waiting for locator('iframe[aria-label="Custom embed"]').contentFrame().locator('#innerFrame').contentFrame().locator('#userHtmlFrame').contentFrame().locator('section:visible')
    14 × locator resolved to <section id="p-dash" class="p on">…</section>
       - unexpected value "SDMU officer dashboard
Advance clock 10 minutesClear all alerts
Danger alerts awaiting approvalNone.
Issued alertsWARNING Kelana Town | 08:01 | auto
Volunteer reportsNone.
Audit log08:01 Alert issued: WARNING for Kelana Town (auto)08:00 All alerts cleared"

```

```yaml
- heading "SDMU officer dashboard" [level=2]
- button "Advance clock 10 minutes"
- button "Clear all alerts"
- heading "Danger alerts awaiting approval" [level=2]
- text: None.
- heading "Issued alerts" [level=2]
- text: WARNING Kelana Town | 08:01 | auto
- heading "Volunteer reports" [level=2]
- text: None.
- heading "Audit log" [level=2]
- text: "08:01 Alert issued: WARNING for Kelana Town (auto) 08:00 All alerts cleared"
```

# Test source

```ts
  1  | // TP-02-007 / TC-02-007 - "Partial mock candidate with additional timing/approval controls"
  2  | // Step 4 waits 9 minutes in real time, as the TPS instructs.
  3  | import { test, expect } from '@playwright/test';
  4  | import { BanjirWatch, note } from '../helpers/banjirwatch';
  5  | 
  6  | const ALL_CLEAR = /all[- ]clear/i; // does not match the button "Clear all alerts" or the log line "All alerts cleared"
  7  | const BELOW_WATCH = { station: 'KLN-002', river: 2.5, rain: 10, rise: 0 } as const;
  8  | 
  9  | const minutes = (hhmm: string) => Number(hhmm.slice(0, 2)) * 60 + Number(hhmm.slice(3, 5));
  10 | 
  11 | test.describe('TC-02-007 Verify issued and escalated alerts resolve after 30 minutes below Watch and an approved all-clear, and that 29 minutes does not trigger an all-clear proposal.', () => {
  12 |   test('TC-02-007 #1 issued alert resolves after 30 minutes below Watch', async ({ page }) => {
  13 |     const bw = await BanjirWatch.open(page);
  14 |     await bw.clearAllAlerts();
  15 |     await bw.setAreaLevel('KLN-002', 'Warning');
  16 |     await bw.sendReading(BELOW_WATCH);
  17 |     for (let i = 0; i < 3; i++) { // TCS: advance 10 minutes three times, sending a below-Watch reading each time
  18 |       await bw.advanceClock10Minutes();
  19 |       await bw.sendReading(BELOW_WATCH);
  20 |     }
  21 |     await bw.recordDashboard();
  22 |     // TCS: "The alert moves from Issued (S3) to Resolved (S5)" after the all-clear is approved. The engine must propose it first.
> 23 |     await expect(bw.app.locator('section:visible'), 'an all-clear is proposed after 30 minutes below Watch').toContainText(ALL_CLEAR);
     |                                                                                                              ^ Error: an all-clear is proposed after 30 minutes below Watch
  24 |     // Not reachable in BW-0.9.3-RC1: no all-clear control has ever been seen, so its selector cannot be verified (SPR-04).
  25 |     throw new Error('SCRIPT INCOMPLETE: an all-clear proposal is now shown; add its approval control and the Resolved check');
  26 |   });
  27 | 
  28 |   test('TC-02-007 #2 escalated alert resolves after 30 minutes below Watch', async () => {
  29 |     test.skip(true, 'COULD NOT BE TESTED: blocked by BUG-TBD (no all-clear is ever proposed, see TC-02-007 #1), so there is nothing to approve');
  30 |   });
  31 | 
  32 |   test('TC-02-007 #3 officer approves the proposed all-clear and the alert is resolved', async () => {
  33 |     test.skip(true, 'COULD NOT BE TESTED: blocked by BUG-TBD (no all-clear is ever proposed, see TC-02-007 #1), so there is nothing to approve');
  34 |   });
  35 | 
  36 |   test('TC-02-007 #4 29 minutes below Watch proposes no all-clear and the alert stays active', async ({ page }) => {
  37 |     test.setTimeout(15 * 60_000); // 20 simulated minutes plus a 9-minute real wait
  38 |     const bw = await BanjirWatch.open(page);
  39 |     await bw.clearAllAlerts();
  40 |     await bw.setAreaLevel('KLN-002', 'Warning');
  41 |     await bw.sendReading(BELOW_WATCH); // one reading only: every further reading would add a minute
  42 |     await bw.advanceClock10Minutes(2);
  43 | 
  44 |     const before = await bw.clock.innerText();
  45 |     await page.waitForTimeout(9 * 60_000);
  46 |     const after = await bw.clock.innerText();
  47 |     note('evidence', `Displayed clock before the 9-minute wait: ${before}; after: ${after}`);
  48 |     await bw.recordDashboard();
  49 |     test.skip(minutes(after) - minutes(before) !== 9,
  50 |       `COULD NOT BE TESTED: the displayed clock does not follow real time (${before} before and ${after} after a 9-minute wait), so 29 minutes cannot be reached`);
  51 | 
  52 |     // TCS: "no all-clear is proposed and the alert stays active."
  53 |     await expect.soft(bw.app.locator('section:visible'), 'no all-clear is proposed at 29 minutes').not.toContainText(ALL_CLEAR);
  54 |     await expect.soft(bw.issued, 'the alert stays active').toContainText('WARNING Kelana Town');
  55 |   });
  56 | });
  57 | 
```