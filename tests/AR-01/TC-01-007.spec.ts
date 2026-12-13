// TP-01-007 / TC-01-007 - "Manual or Playwright candidate"
// KLN-002 Kelana Town, river 2.0 m, rise 0 m/h, forecast 40 mm, Sensor working checked.
import { test, expect } from '@playwright/test';
import { BanjirWatch, Level } from '../helpers/banjirwatch';

const steps: { name: string; rain: number; level: Level }[] = [
  { name: 'TC-01-007 #1 rainfall 10 mm/h is Normal', rain: 10, level: 'Normal' },
  { name: 'TC-01-007 #2 rainfall 40 mm/h is Watch', rain: 40, level: 'Watch' },
  { name: 'TC-01-007 #3 rainfall 60 mm/h is Warning', rain: 60, level: 'Warning' },
  { name: 'TC-01-007 #4 rainfall 100 mm/h is Danger', rain: 100, level: 'Danger' },
  { name: 'TC-01-007 #5 rainfall 29 mm/h is Normal', rain: 29, level: 'Normal' },
  { name: 'TC-01-007 #6 rainfall 30 mm/h is Watch', rain: 30, level: 'Watch' },
  { name: 'TC-01-007 #7 rainfall 49 mm/h is Watch', rain: 49, level: 'Watch' },
  { name: 'TC-01-007 #8 rainfall 50 mm/h is Warning', rain: 50, level: 'Warning' },
  { name: 'TC-01-007 #9 rainfall 69 mm/h is Warning', rain: 69, level: 'Warning' },
  { name: 'TC-01-007 #10 rainfall 70 mm/h is Danger', rain: 70, level: 'Danger' },
];

test.describe('TC-01-007 Verify the rainfall sets the correct alert level.', () => {
  for (const s of steps) {
    test(s.name, async ({ page }) => {
      const bw = await BanjirWatch.open(page);
      await bw.clearAllAlerts();
      await bw.sendReading({ station: 'KLN-002', river: 2.0, rain: s.rain, rise: 0 });
      // TCS: "The alert level is <level>."
      await expect.soft(bw.sensorResponse, `rainfall ${s.rain} mm/h is ${s.level}`).toHaveText(bw.levelText('KLN-002', s.level));
      await bw.recordDashboard();
    });
  }
});
