// TP-07-001 / TC-07-001 - no label in the TPS; automated where the visible controls support the step
// Home = Kelana Town, Work = Industrial Park, School = Student Hostel Zone. Dummy subscriber only (ENV-02).
import { test, expect } from '@playwright/test';
import { BanjirWatch, note, STATIONS } from '../helpers/banjirwatch';

const PHONE = '000-0000001';
const HOME = STATIONS['KLN-002'];
const WORK = STATIONS['KLN-006'];
const SCHOOL = STATIONS['KLN-007'];

test.describe('TC-07-001 Verify the 3-location limit, channel and language preferences, registration channels and unsubscribe deletion.', () => {
  test('TC-07-001 #1 three locations are saved and a Watch push arrives for Work', async ({ page }) => {
    const bw = await BanjirWatch.open(page);
    await bw.clearAllAlerts();
    await bw.registerSubscriber({ phone: PHONE, language: 'English', channel: 'Push notification', areas: [HOME, WORK, SCHOOL] });
    await bw.setAreaLevel('KLN-006', 'Watch');
    await bw.recordInbox();
    // TCS: "all 3 locations are saved and a push alert arrives for Work (A-01)."
    await expect.soft(bw.savedLocations.locator('.it'), 'all 3 locations are saved')
      .toHaveText([new RegExp(HOME), new RegExp(WORK), new RegExp(SCHOOL)]);
    await expect.soft(bw.alertsFor(WORK, 'Watch', 'PUSH'), 'push alert for Work').toHaveCount(1);
  });

  test('TC-07-001 #2 Push + SMS and English are saved and later alerts follow them', async ({ page }) => {
    const bw = await BanjirWatch.open(page);
    await bw.clearAllAlerts();
    await bw.openView('Subscriber app');
    const channel = bw.app.locator('#ch');
    note('evidence', `Channel options: ${(await channel.locator('option').allInnerTexts()).join(', ')}`);
    await bw.app.locator('#ph').fill(PHONE);
    await bw.app.locator('#lg').selectOption({ label: 'English' });
    const chosen = await channel.selectOption([{ label: 'Push notification' }, { label: 'SMS' }]);
    await bw.app.getByRole('button', { name: 'Register', exact: true }).click(); // the build saves preferences with Register
    await expect(bw.app.locator('#regs'), 'the preferences are submitted').toHaveText(`Registered ${PHONE}`);
    await bw.app.locator('#la').selectOption({ label: HOME });
    await bw.app.getByRole('button', { name: 'Add location', exact: true }).click();
    await bw.setAreaLevel('KLN-002', 'Warning');
    await bw.recordInbox();
    // TCS: "preferences are saved to the profile and subsequent alerts follow the chosen channels and language."
    expect.soft(chosen, 'Push and SMS can both be selected').toHaveLength(2);
    await expect.soft(bw.alertsFor(HOME, 'Warning', 'PUSH'), 'the alert arrives by push').toHaveCount(1);
    await expect.soft(bw.alertsFor(HOME, 'Warning', 'SMS'), 'the alert arrives by SMS').toHaveCount(1);
    await expect.soft(bw.alertsFor(HOME, 'Warning').first(), 'the alert is in English').toContainText('WARNING alert');
  });

  test('TC-07-001 #3 registration by app, USSD *123# and call centre', async () => {
    test.skip(true, 'COULD NOT BE TESTED: the build has no USSD *123# or call centre agent view, so "all three registration channels" cannot be checked (app registration is exercised in TC-07-001 #1)');
  });

  test('TC-07-001 #4 unsubscribe deletes personal details and keeps only anonymised records', async ({ page }) => {
    const bw = await BanjirWatch.open(page);
    await bw.clearAllAlerts();
    await bw.registerSubscriber({ phone: PHONE, language: 'English', channel: 'Push notification', areas: [HOME, WORK, SCHOOL] });
    await bw.setAreaLevel('KLN-006', 'Watch');
    await bw.recordInbox();
    await expect(bw.alertsFor(WORK, 'Watch'), 'precondition: there is alert delivery history').toHaveCount(1);

    await bw.app.getByRole('button', { name: 'Unsubscribe', exact: true }).click();
    await expect(bw.app.locator('#regs'), 'the unsubscribe request is processed').toContainText('Unsubscribed');
    await expect.soft(bw.savedLocations, 'saved locations are deleted').toHaveText('');
    await bw.recordDashboard();
    note('partial observation', 'COULD NOT BE TESTED: the subscriber and audit tables themselves, because only the dashboard audit log is visible. The build has no name field.');
    // TCS: "personal details (name, phone number, saved locations) are deleted while anonymised delivery records stay for audit (A-10)."
    await expect.soft(bw.auditLog, 'delivery records stay for audit').toContainText(/delivery log retained/i);
    await expect.soft(bw.auditLog, 'the phone number is deleted from the kept records').not.toContainText(PHONE);
  });
});
