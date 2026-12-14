# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: AR-02\TC-02-002.spec.ts >> TC-02-002 Verify an officer rejects a pending Danger alert with a reason and the alert moves to Cancelled. >> TC-02-002 #1 pending Danger is rejected with the reason "False sensor reading"
- Location: tests\AR-02\TC-02-002.spec.ts:9:3

# Error details

```
Error: the rejection reason is recorded

expect(locator).toContainText(expected) failed

Locator: locator('iframe[aria-label="Custom embed"]').contentFrame().locator('#innerFrame').contentFrame().locator('#userHtmlFrame').contentFrame().locator('#log')
Expected substring: "False sensor reading"
Received string:    "08:01 Draft rejected08:01 Danger draft created for Hulu Kelana (rural)08:00 All alerts cleared"
Timeout: 5000ms

Call log:
  - the rejection reason is recorded locator('iframe[aria-label="Custom embed"]').contentFrame().locator('#innerFrame').contentFrame().locator('#userHtmlFrame').contentFrame().locator('#log') with timeout 5000ms
  - waiting for locator('iframe[aria-label="Custom embed"]').contentFrame().locator('#innerFrame').contentFrame().locator('#userHtmlFrame').contentFrame().locator('#log')
    13 × locator resolved to <div id="log" class="mono sub">…</div>
       - unexpected value "08:01 Draft rejected08:01 Danger draft created for Hulu Kelana (rural)08:00 All alerts cleared"

```

```yaml
- text: 08:01 Draft rejected 08:01 Danger draft created for Hulu Kelana (rural) 08:00 All alerts cleared
```

# Test source

```ts
  1  | // TP-02-002 / TC-02-002 - "Manual or Playwright candidate for visible rejection"
  2  | // The draft has a Reject button. No reason field is shown; the TPS says to compare that observation against the TCS.
  3  | import { test, expect } from '@playwright/test';
  4  | import { BanjirWatch, note } from '../helpers/banjirwatch';
  5  | 
  6  | const REASON = 'False sensor reading';
  7  | 
  8  | test.describe('TC-02-002 Verify an officer rejects a pending Danger alert with a reason and the alert moves to Cancelled.', () => {
  9  |   test(`TC-02-002 #1 pending Danger is rejected with the reason "${REASON}"`, async ({ page }) => {
  10 |     const bw = await BanjirWatch.open(page);
  11 |     await bw.clearAllAlerts();
  12 |     await bw.sendReading({ station: 'KLN-001', river: 2.5, rain: 80, rise: 0, forecast: 40 });
  13 |     await bw.openView('SDMU dashboard');
  14 |     test.skip(!(await bw.pending.innerText()).includes('DANGER'), 'COULD NOT BE TESTED: no pending Danger draft was created to reject (see TC-02-001 #1)');
  15 |     note('evidence', `Draft controls before rejection: ${(await bw.pending.locator('label, button').allInnerTexts()).join(' | ')}`);
  16 | 
  17 |     await bw.pending.getByRole('button', { name: 'Reject', exact: true }).click();
  18 |     await bw.recordDashboard();
  19 |     note('partial observation', 'COULD NOT BE TESTED: the state name "Cancelled (S6)", because the dashboard does not show lifecycle state names');
  20 | 
  21 |     // TCS: "The alert moves from Pending Approval (S2) to Cancelled (S6), the reason is recorded and no alert is issued."
  22 |     await expect.soft(bw.pending, 'the alert left Pending Approval').toHaveText('None.');
  23 |     await expect.soft(bw.issued, 'no alert is issued').toHaveText('None.');
> 24 |     await expect.soft(bw.auditLog, 'the rejection reason is recorded').toContainText(REASON);
     |                                                                        ^ Error: the rejection reason is recorded
  25 |   });
  26 | });
  27 | 
```