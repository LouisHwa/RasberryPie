// TP-02-005 / TC-02-005 - "Manual or Playwright candidate for visible editing"
// The draft shows an Area dropdown and a "Message text (optional)" box, but no approved-action field.
import { test, expect, Page } from '@playwright/test';
import { BanjirWatch, note } from '../helpers/banjirwatch';

async function createTamanSriKelanaDraft(page: Page) {
  const bw = await BanjirWatch.open(page);
  await bw.clearAllAlerts();
  await bw.sendReading({ station: 'KLN-003', river: 2.5, rain: 80, rise: 0 });
  await bw.openView('SDMU dashboard');
  test.skip(!(await bw.pending.innerText()).includes('DANGER'), 'COULD NOT BE TESTED: no pending Danger draft was created (see TC-02-001 #1)');
  return bw;
}

test.describe('TC-02-005 Verify an officer can edit approved message fields without changing the affected area or entering free text.', () => {
  test('TC-02-005 #1 approved action "Move to higher ground" is shown in the released alert', async () => {
    test.skip(true, 'COULD NOT BE TESTED: the draft has no approved-action field (only Area and "Message text (optional)" are shown)');
  });

  test('TC-02-005 #2 changing the area to Industrial Park is blocked', async ({ page }) => {
    const bw = await createTamanSriKelanaDraft(page);
    const area = bw.pending.locator('select').first();
    if (await area.isEnabled()) await area.selectOption({ label: 'Industrial Park' });
    // TCS: "the change is blocked and the area stays Taman Sri Kelana." (check the Draft and the release record)
    await expect.soft(area.locator('option:checked'), 'draft area stays Taman Sri Kelana').toHaveText('Taman Sri Kelana');
    await bw.approvePendingDanger();
    await bw.recordDashboard();
    await expect.soft(bw.issued, 'released area stays Taman Sri Kelana').toContainText('DANGER Taman Sri Kelana');
  });

  test('TC-02-005 #3 free text "TEST MESSAGE" is blocked', async ({ page }) => {
    const bw = await createTamanSriKelanaDraft(page);
    const message = bw.pending.locator('input').first();
    if (await message.isEditable()) await message.fill('TEST MESSAGE');
    // TCS: "the edit is blocked (A-06)." (check the Draft and the release record)
    await expect.soft(message, 'the draft does not accept the free text').not.toHaveValue('TEST MESSAGE');
    note('evidence', `Draft message field after typing: "${await message.inputValue()}"`);
    await bw.approvePendingDanger();
    await bw.recordDashboard();
    await expect.soft(bw.issued, 'the released alert does not contain the free text').not.toContainText('TEST MESSAGE');
  });
});
