// TP-01-001 / TC-01-001 - "Manual or Playwright candidate"
// KLN-002 Kelana Town, Sensor working checked, rainfall 10 mm/h, rise 0 m/h, forecast 40 mm.
import { test, expect } from '@playwright/test';
import { BanjirWatch, note, STATIONS } from '../helpers/banjirwatch';

const steps = [
  { name: 'TC-01-001 #1 river level 7.5 m accepted', river: 7.5, accepted: true },
  { name: 'TC-01-001 #2 river level -2.0 m rejected', river: -2.0, accepted: false },
  { name: 'TC-01-001 #3 river level 20.0 m rejected', river: 20.0, accepted: false },
  { name: 'TC-01-001 #4 river level -0.1 m rejected', river: -0.1, accepted: false },
  { name: 'TC-01-001 #5 river level 0.0 m accepted', river: 0.0, accepted: true },
  { name: 'TC-01-001 #6 river level 15.0 m accepted', river: 15.0, accepted: true },
  { name: 'TC-01-001 #7 river level 15.1 m rejected', river: 15.1, accepted: false },
];

test.describe('TC-01-001 Verify a river level reading from 0 to 15 m is accepted and a reading outside that range is rejected and logged.', () => {
  for (const s of steps) {
    test(s.name, async ({ page }) => {
      const bw = await BanjirWatch.open(page);
      await bw.clearAllAlerts();
      await bw.sendReading({ station: 'KLN-002', river: s.river, rain: 10, rise: 0 });

      if (s.accepted) {
        // TCS: "The reading is accepted and stored."
        await expect(bw.sensorResponse, 'reading is accepted').toHaveText(/^\s*Computed level:/);
      } else {
        // TCS: "The reading is rejected and logged. It is not stored or used."
        await expect.soft(bw.sensorResponse, 'reading is rejected').toHaveText(/^\s*Rejected/);
        await bw.openView('SDMU dashboard');
        await expect.soft(bw.auditLog, 'rejection is logged').toContainText(`Rejected reading, ${STATIONS['KLN-002']}`);
        await expect.soft(bw.pending, 'reading is not used: no pending alert').toHaveText('None.');
        await expect.soft(bw.issued, 'reading is not used: no issued alert').toHaveText('None.');
      }
      note('partial observation', 'COULD NOT BE TESTED: stored / not stored, because the build has no stored-reading view (TPS ENV-03)');
      await bw.recordDashboard();
    });
  }
});
