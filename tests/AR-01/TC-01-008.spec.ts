// TP-01-008 / TC-01-008 - "Manual or Playwright candidate"
// Rainfall 10 mm/h, forecast 40 mm. The river level is set first (rise 0), then the rise rate is sent.
// KLN-002 uses the original 0.5 m/h rule; KLN-003 and KLN-008 use the interim 0.4 m/h rule, set to Watch with 3.2 m.
import { test, expect } from '@playwright/test';
import { BanjirWatch, Level, Station, STATIONS } from '../helpers/banjirwatch';

const ORIGINAL: Station[] = ['KLN-002'];
const INTERIM: Station[] = ['KLN-003', 'KLN-008'];

const steps: { name: string; river: number; start: Level; rise: number; level: Level; stations: Station[] }[] = [
  { name: 'TC-01-008 #1 Watch with rise 0.3 m/h stays Watch', river: 3.5, start: 'Watch', rise: 0.3, level: 'Watch', stations: ORIGINAL },
  { name: 'TC-01-008 #2 Watch with rise 0.8 m/h goes up to Warning', river: 3.5, start: 'Watch', rise: 0.8, level: 'Warning', stations: ORIGINAL },
  { name: 'TC-01-008 #3 Normal with rise 0.8 m/h goes up to Watch', river: 2.0, start: 'Normal', rise: 0.8, level: 'Watch', stations: ORIGINAL },
  { name: 'TC-01-008 #4 Danger with rise 0.8 m/h stays Danger', river: 6.0, start: 'Danger', rise: 0.8, level: 'Danger', stations: ORIGINAL },
  { name: 'TC-01-008 #5 Watch with rise 0.5 m/h stays Watch', river: 3.5, start: 'Watch', rise: 0.5, level: 'Watch', stations: ORIGINAL },
  { name: 'TC-01-008 #6 Watch with rise 0.6 m/h goes up to Warning', river: 3.5, start: 'Watch', rise: 0.6, level: 'Warning', stations: ORIGINAL },
  { name: 'TC-01-008 #7 TCOV-01-080 both interim areas at Watch with rise 0.4 m/h do not change', river: 3.2, start: 'Watch', rise: 0.4, level: 'Watch', stations: INTERIM },
  { name: 'TC-01-008 #8 TCOV-01-081 both interim areas at Watch with rise 0.5 m/h go up to Warning', river: 3.2, start: 'Watch', rise: 0.5, level: 'Warning', stations: INTERIM },
];

test.describe('TC-01-008 Verify a rise rate above 0.5 m/h raises the alert level by one, including the level 0 and Danger cases, and the 0.4 m/h rule in the interim areas (CR-09-B)', () => {
  for (const s of steps) {
    test(s.name, async ({ page }) => {
      const bw = await BanjirWatch.open(page);
      for (const station of s.stations) {
        await test.step(`${station} ${STATIONS[station]}: ${s.start} then rise ${s.rise} m/h`, async () => {
          await bw.clearAllAlerts();
          const before = await bw.sendReading({ station, river: s.river, rain: 10, rise: 0 });
          // Prerequisite from TC-01-006 (TPS Set Up 3)
          test.skip(!bw.levelText(station, s.start).test(before),
            `COULD NOT BE TESTED: ${STATIONS[station]} could not be set to ${s.start} first (response: ${before})`);

          await bw.sendReading({ station, river: s.river, rain: 10, rise: s.rise });
          // TCS: the level stays, or goes up by one, to the level given for this step.
          await expect.soft(bw.sensorResponse, `${STATIONS[station]} from ${s.start} with rise ${s.rise} m/h is ${s.level}`)
            .toHaveText(bw.levelText(station, s.level));
          await bw.recordDashboard();
        });
      }
    });
  }
});
