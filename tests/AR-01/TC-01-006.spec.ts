// TP-01-006 / TC-01-006 - "Manual or Playwright candidate"
// TD-01-C: rainfall 10 mm/h, rise 0 m/h, forecast 40 mm, Sensor working checked.
// KLN-002 uses the original thresholds. The TPS runs every interim value separately in KLN-003 and KLN-008.
import { test, expect } from '@playwright/test';
import { BanjirWatch, Level, Station, STATIONS } from '../helpers/banjirwatch';

const ORIGINAL: Station[] = ['KLN-002'];
const INTERIM: Station[] = ['KLN-003', 'KLN-008'];

const steps: { name: string; river: number; level: Level; stations: Station[] }[] = [
  // Original thresholds, Kelana Town
  { name: 'TC-01-006 #1 Kelana Town 2.0 m is Normal', river: 2.0, level: 'Normal', stations: ORIGINAL },
  { name: 'TC-01-006 #2 Kelana Town 3.5 m is Watch', river: 3.5, level: 'Watch', stations: ORIGINAL },
  { name: 'TC-01-006 #3 Kelana Town 4.5 m is Warning', river: 4.5, level: 'Warning', stations: ORIGINAL },
  { name: 'TC-01-006 #4 Kelana Town 6.0 m is Danger', river: 6.0, level: 'Danger', stations: ORIGINAL },
  { name: 'TC-01-006 #5 Kelana Town 2.9 m is Normal', river: 2.9, level: 'Normal', stations: ORIGINAL },
  { name: 'TC-01-006 #6 Kelana Town 3.0 m is Watch', river: 3.0, level: 'Watch', stations: ORIGINAL },
  { name: 'TC-01-006 #7 Kelana Town 3.9 m is Watch', river: 3.9, level: 'Watch', stations: ORIGINAL },
  { name: 'TC-01-006 #8 Kelana Town 4.0 m is Warning', river: 4.0, level: 'Warning', stations: ORIGINAL },
  { name: 'TC-01-006 #9 Kelana Town 4.9 m is Warning', river: 4.9, level: 'Warning', stations: ORIGINAL },
  { name: 'TC-01-006 #10 Kelana Town 5.0 m is Danger', river: 5.0, level: 'Danger', stations: ORIGINAL },
  // Interim thresholds (CR-09-B)
  { name: 'TC-01-006 #11 TCOV-01-069 Taman Sri Kelana 2.0 m is Normal (also Riverside Heights)', river: 2.0, level: 'Normal', stations: INTERIM },
  { name: 'TC-01-006 #12 TCOV-01-070 Taman Sri Kelana 3.2 m is Watch (also Riverside Heights)', river: 3.2, level: 'Watch', stations: INTERIM },
  { name: 'TC-01-006 #13 TCOV-01-071 Riverside Heights 4.2 m is Warning (also Taman Sri Kelana)', river: 4.2, level: 'Warning', stations: INTERIM },
  { name: 'TC-01-006 #14 TCOV-01-072 Riverside Heights 5.5 m is Danger (also Taman Sri Kelana)', river: 5.5, level: 'Danger', stations: INTERIM },
  { name: 'TC-01-006 #15 TCOV-01-073 Kelana Town 2.7 m stays Normal', river: 2.7, level: 'Normal', stations: ORIGINAL },
  { name: 'TC-01-006 #16 TCOV-01-074 both interim areas 2.6 m is Normal', river: 2.6, level: 'Normal', stations: INTERIM },
  { name: 'TC-01-006 #17 TCOV-01-075 both interim areas 2.7 m is Watch', river: 2.7, level: 'Watch', stations: INTERIM },
  { name: 'TC-01-006 #18 TCOV-01-076 both interim areas 3.6 m is Watch', river: 3.6, level: 'Watch', stations: INTERIM },
  { name: 'TC-01-006 #19 TCOV-01-077 both interim areas 3.7 m is Warning', river: 3.7, level: 'Warning', stations: INTERIM },
  { name: 'TC-01-006 #20 TCOV-01-078 both interim areas 4.6 m is Warning', river: 4.6, level: 'Warning', stations: INTERIM },
  { name: 'TC-01-006 #21 TCOV-01-079 both interim areas 4.7 m is Danger', river: 4.7, level: 'Danger', stations: INTERIM },
];

test.describe('TC-01-006 Verify the river level sets the correct alert level, including the interim thresholds in Taman Sri Kelana and Riverside Heights (CR-09-B)', () => {
  for (const s of steps) {
    test(s.name, async ({ page }) => {
      const bw = await BanjirWatch.open(page);
      for (const station of s.stations) {
        await test.step(`${station} ${STATIONS[station]} at ${s.river.toFixed(1)} m`, async () => {
          await bw.clearAllAlerts();
          await bw.sendReading({ station, river: s.river, rain: 10, rise: 0 });
          // TCS: "The alert level is <level>." Soft, so the second interim area is still recorded if the first fails.
          await expect.soft(bw.sensorResponse, `${STATIONS[station]} at ${s.river.toFixed(1)} m is ${s.level}`)
            .toHaveText(bw.levelText(station, s.level));
          await bw.recordDashboard(); // a pending Danger is not approved (TPS Set Up 8)
        });
      }
    });
  }
});
