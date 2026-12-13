// TP-01-005 / TC-01-005 - "Partial mock candidate"
// Only the 20-minute step can use "Advance clock 10 minutes" (two clicks). 5, 14 and 15 minutes need a finer clock.
import { test, expect } from '@playwright/test';
import { BanjirWatch, note } from '../helpers/banjirwatch';

const finerClock = (minutes: number) =>
  `COULD NOT BE TESTED: ${minutes} minutes since the last reading needs a finer clock than "Advance clock 10 minutes"`;

test.describe('TC-01-005 Verify a station with no reading for 15 minutes is marked faulty and maintenance is alerted.', () => {
  test('TC-01-005 #1 5 minutes without a reading, station stays working', async () => {
    test.skip(true, finerClock(5));
  });

  test('TC-01-005 #2 20 minutes without a reading, station is marked faulty', async ({ page }) => {
    const bw = await BanjirWatch.open(page);
    await bw.clearAllAlerts();
    await bw.sendReading({ station: 'KLN-002', river: 2.0, rain: 10, rise: 0 });
    await expect(bw.sensorResponse, 'baseline: the station is working').toHaveText(bw.levelText('KLN-002', 'Normal'));
    await bw.advanceClock10Minutes(2);
    await bw.recordDashboard();
    note('partial observation', 'COULD NOT BE TESTED: maintenance alert, because the build has no maintenance view (TPS ENV-03)');

    // TCS: "The station is marked faulty and maintenance is alerted."
    // The build shows a station fault in two places: the Sensors response and the audit log.
    const audit = await bw.auditLog.innerText();
    await bw.openView('Sensors');
    const response = await bw.sensorResponse.innerText();
    expect(`Sensors response: ${response}\nAudit log: ${audit}`, 'station is marked faulty after 20 minutes of silence')
      .toMatch(/faulty|NO[_ ]DATA/i);
  });

  test('TC-01-005 #3 14 minutes without a reading, station stays working', async () => {
    test.skip(true, finerClock(14));
  });

  test('TC-01-005 #4 15 minutes without a reading, station is marked faulty', async () => {
    test.skip(true, finerClock(15));
  });
});
