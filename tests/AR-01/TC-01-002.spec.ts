// TP-01-002 / TC-01-002 - "Manual or Playwright candidate"
// KLN-002 Kelana Town, Sensor working checked, river 2.0 m, rise 0 m/h, forecast 40 mm.
import { test, expect } from '@playwright/test';
import { BanjirWatch, note, STATIONS } from '../helpers/banjirwatch';

const steps = [
  { name: 'TC-01-002 #1 rainfall 40 mm/h accepted', rain: 40, accepted: true },
  { name: 'TC-01-002 #2 rainfall -10 mm/h rejected', rain: -10, accepted: false },
  { name: 'TC-01-002 #3 rainfall 350 mm/h rejected', rain: 350, accepted: false },
  { name: 'TC-01-002 #4 rainfall -1 mm/h rejected', rain: -1, accepted: false },
  { name: 'TC-01-002 #5 rainfall 0 mm/h accepted', rain: 0, accepted: true },
  { name: 'TC-01-002 #6 rainfall 300 mm/h accepted', rain: 300, accepted: true },
  { name: 'TC-01-002 #7 rainfall 301 mm/h rejected', rain: 301, accepted: false },
];

test.describe('TC-01-002 Verify a rainfall reading from 0 to 300 mm/h is accepted and a reading outside that range is rejected and logged.', () => {
  for (const s of steps) {
    test(s.name, async ({ page }) => {
      const bw = await BanjirWatch.open(page);
      await bw.clearAllAlerts();
      await bw.sendReading({ station: 'KLN-002', river: 2.0, rain: s.rain, rise: 0 });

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
