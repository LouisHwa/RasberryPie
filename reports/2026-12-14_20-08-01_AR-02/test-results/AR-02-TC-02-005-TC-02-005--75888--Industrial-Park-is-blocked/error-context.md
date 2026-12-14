# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: AR-02\TC-02-005.spec.ts >> TC-02-005 Verify an officer can edit approved message fields without changing the affected area or entering free text. >> TC-02-005 #2 changing the area to Industrial Park is blocked
- Location: tests\AR-02\TC-02-005.spec.ts:20:3

# Error details

```
Error: draft area stays Taman Sri Kelana

expect(locator).toHaveText(expected) failed

Locator:  locator('iframe[aria-label="Custom embed"]').contentFrame().locator('#innerFrame').contentFrame().locator('#userHtmlFrame').contentFrame().locator('#pend').locator('select').first().locator('option:checked')
Expected: "Taman Sri Kelana"
Received: "Industrial Park"
Timeout:  5000ms

Call log:
  - draft area stays Taman Sri Kelana locator('iframe[aria-label="Custom embed"]').contentFrame().locator('#innerFrame').contentFrame().locator('#userHtmlFrame').contentFrame().locator('#pend').locator('select').first().locator('option:checked') with timeout 5000ms
  - waiting for locator('iframe[aria-label="Custom embed"]').contentFrame().locator('#innerFrame').contentFrame().locator('#userHtmlFrame').contentFrame().locator('#pend').locator('select').first().locator('option:checked')
    13 × locator resolved to <option value="5">Industrial Park</option>
       - unexpected value "Industrial Park"

```

```yaml
- banner:
  - heading "BanjirWatch Build BW-0.9.3-RC1 | Staging" [level=1]
  - text: "Sungai Kelana River Basin flood early-warning platform. Simulated time: 08:01"
- navigation:
  - button "Subscriber app"
  - button "Sensors"
  - button "SDMU dashboard"
  - button "Volunteer"
- main:
  - heading "SDMU officer dashboard" [level=2]
  - button "Advance clock 10 minutes"
  - button "Clear all alerts"
  - heading "Danger alerts awaiting approval" [level=2]
  - text: "DANGER 08:01 | stations confirming: 1 Area"
  - combobox:
    - option "Hulu Kelana (rural)"
    - option "Kelana Town"
    - option "Taman Sri Kelana"
    - option "Bukit Orang Asli Settlement"
    - option "Kelana Delta Farmland"
    - option "Industrial Park" [selected]
    - option "Student Hostel Zone"
    - option "Riverside Heights"
  - text: Message text (optional)
  - textbox
  - button "Approve"
  - button "Reject"
  - heading "Issued alerts" [level=2]
  - text: None.
  - heading "Volunteer reports" [level=2]
  - text: None.
  - heading "Audit log" [level=2]
  - text: 08:01 Danger draft created for Taman Sri Kelana 08:00 All alerts cleared
```

```
Error: released area stays Taman Sri Kelana

expect(locator).toContainText(expected) failed

Locator: locator('iframe[aria-label="Custom embed"]').contentFrame().locator('#innerFrame').contentFrame().locator('#userHtmlFrame').contentFrame().locator('#iss')
Expected substring: "DANGER Taman Sri Kelana"
Received string:    "DANGER Industrial Park | 08:01 | approved"
Timeout: 5000ms

Call log:
  - released area stays Taman Sri Kelana locator('iframe[aria-label="Custom embed"]').contentFrame().locator('#innerFrame').contentFrame().locator('#userHtmlFrame').contentFrame().locator('#iss') with timeout 5000ms
  - waiting for locator('iframe[aria-label="Custom embed"]').contentFrame().locator('#innerFrame').contentFrame().locator('#userHtmlFrame').contentFrame().locator('#iss')
    13 × locator resolved to <div id="iss" class="sub">…</div>
       - unexpected value "DANGER Industrial Park | 08:01 | approved"

```

```yaml
- text: DANGER Industrial Park | 08:01 | approved
```

# Test source

```ts
  1  | // TP-02-005 / TC-02-005 - "Manual or Playwright candidate for visible editing"
  2  | // The draft shows an Area dropdown and a "Message text (optional)" box, but no approved-action field.
  3  | import { test, expect, Page } from '@playwright/test';
  4  | import { BanjirWatch, note } from '../helpers/banjirwatch';
  5  | 
  6  | async function createTamanSriKelanaDraft(page: Page) {
  7  |   const bw = await BanjirWatch.open(page);
  8  |   await bw.clearAllAlerts();
  9  |   await bw.sendReading({ station: 'KLN-003', river: 2.5, rain: 80, rise: 0 });
  10 |   await bw.openView('SDMU dashboard');
  11 |   test.skip(!(await bw.pending.innerText()).includes('DANGER'), 'COULD NOT BE TESTED: no pending Danger draft was created (see TC-02-001 #1)');
  12 |   return bw;
  13 | }
  14 | 
  15 | test.describe('TC-02-005 Verify an officer can edit approved message fields without changing the affected area or entering free text.', () => {
  16 |   test('TC-02-005 #1 approved action "Move to higher ground" is shown in the released alert', async () => {
  17 |     test.skip(true, 'COULD NOT BE TESTED: the draft has no approved-action field (only Area and "Message text (optional)" are shown)');
  18 |   });
  19 | 
  20 |   test('TC-02-005 #2 changing the area to Industrial Park is blocked', async ({ page }) => {
  21 |     const bw = await createTamanSriKelanaDraft(page);
  22 |     const area = bw.pending.locator('select').first();
  23 |     if (await area.isEnabled()) await area.selectOption({ label: 'Industrial Park' });
  24 |     // TCS: "the change is blocked and the area stays Taman Sri Kelana." (check the Draft and the release record)
  25 |     await expect.soft(area.locator('option:checked'), 'draft area stays Taman Sri Kelana').toHaveText('Taman Sri Kelana');
  26 |     await bw.approvePendingDanger();
  27 |     await bw.recordDashboard();
> 28 |     await expect.soft(bw.issued, 'released area stays Taman Sri Kelana').toContainText('DANGER Taman Sri Kelana');
     |                                                                          ^ Error: released area stays Taman Sri Kelana
  29 |   });
  30 | 
  31 |   test('TC-02-005 #3 free text "TEST MESSAGE" is blocked', async ({ page }) => {
  32 |     const bw = await createTamanSriKelanaDraft(page);
  33 |     const message = bw.pending.locator('input').first();
  34 |     if (await message.isEditable()) await message.fill('TEST MESSAGE');
  35 |     // TCS: "the edit is blocked (A-06)." (check the Draft and the release record)
  36 |     await expect.soft(message, 'the draft does not accept the free text').not.toHaveValue('TEST MESSAGE');
  37 |     note('evidence', `Draft message field after typing: "${await message.inputValue()}"`);
  38 |     await bw.approvePendingDanger();
  39 |     await bw.recordDashboard();
  40 |     await expect.soft(bw.issued, 'the released alert does not contain the free text').not.toContainText('TEST MESSAGE');
  41 |   });
  42 | });
  43 | 
```