// Shared actions for the BanjirWatch mock build BW-0.9.3-RC1 (TPS UI-01 to UI-04, SPR-01, SPR-03).
// All selectors were verified on the live site with tests/_explore/explore-views.spec.ts (SPR-04).
import { test, expect, Page, FrameLocator, Locator } from '@playwright/test';

export const SITE_URL = 'https://sites.google.com/view/swe3043?usp=sharing';

export type View = 'Subscriber app' | 'Sensors' | 'SDMU dashboard' | 'Volunteer';
export type Level = 'Normal' | 'Watch' | 'Warning' | 'Danger';

export const STATIONS = {
  'KLN-001': 'Hulu Kelana (rural)',
  'KLN-002': 'Kelana Town',
  'KLN-003': 'Taman Sri Kelana',
  'KLN-004': 'Bukit Orang Asli Settlement',
  'KLN-005': 'Kelana Delta Farmland',
  'KLN-006': 'Industrial Park',
  'KLN-007': 'Student Hostel Zone',
  'KLN-008': 'Riverside Heights',
} as const;
export type Station = keyof typeof STATIONS;

export interface Reading {
  station: Station;
  river: number;      // River level (m)
  rain: number;       // Rainfall (mm/h)
  rise: number;       // Rise rate (m/h)
  forecast?: number;  // 24 h forecast (mm); neutral fixture 40 mm (TPS UI-02)
  working?: boolean;  // Sensor working checkbox
}

/** Adds a line to the test's report entry (SPR-02: partial observations are recorded separately). */
export function note(type: 'evidence' | 'partial observation', description: string) {
  test.info().annotations.push({ type, description });
}

export class BanjirWatch {
  readonly app: FrameLocator;
  readonly clock: Locator;
  readonly sensorResponse: Locator;
  readonly pending: Locator;
  readonly issued: Locator;
  readonly volunteerReports: Locator;
  readonly auditLog: Locator;

  constructor(readonly page: Page) {
    this.app = page
      .frameLocator('iframe[aria-label="Custom embed"]')
      .frameLocator('#innerFrame')
      .frameLocator('#userHtmlFrame');
    this.clock = this.app.locator('#clk');
    this.sensorResponse = this.app.locator('#sres');
    this.pending = this.app.locator('#pend');
    this.issued = this.app.locator('#iss');
    this.volunteerReports = this.app.locator('#vrep');
    this.auditLog = this.app.locator('#log');
  }

  /** ENV-01: open the mock build and record the build and the starting clock. */
  static async open(page: Page): Promise<BanjirWatch> {
    const bw = new BanjirWatch(page);
    await page.goto(SITE_URL);
    await expect(bw.app.locator('header')).toContainText('BW-0.9.3-RC1', { timeout: 30_000 });
    note('evidence', `Build BW-0.9.3-RC1, starting clock ${await bw.clock.innerText()}`);
    return bw;
  }

  async openView(view: View) {
    await this.app.locator('#nav').getByRole('button', { name: view, exact: true }).click();
  }

  /** SPR-01: clear the alert lists and confirm they are empty. Does not reset clock, subscribers, history or audit log. */
  async clearAllAlerts() {
    await this.openView('SDMU dashboard');
    await this.app.getByRole('button', { name: 'Clear all alerts', exact: true }).click();
    await expect(this.pending, 'SPR-01: pending list is cleared').toHaveText('None.');
    await expect(this.issued, 'SPR-01: issued list is cleared').toHaveText('None.');
  }

  /** SPR-03: advance the simulated clock by 10 minutes, the given number of times, recording it before and after. */
  async advanceClock10Minutes(times = 1) {
    await this.openView('SDMU dashboard');
    for (let i = 0; i < times; i++) {
      const before = await this.clock.innerText();
      await this.app.getByRole('button', { name: 'Advance clock 10 minutes', exact: true }).click();
      await expect(this.clock, 'SPR-03: clock moves').not.toHaveText(before);
      note('evidence', `Clock advanced ${before} -> ${await this.clock.innerText()}`);
    }
  }

  /** UI-02: send one sensor reading with exact values and record the response. */
  async sendReading(r: Reading): Promise<string> {
    await this.openView('Sensors');
    await this.app.locator('#sa').selectOption({ label: `${r.station} | ${STATIONS[r.station]}` });
    await this.app.locator('#sr').fill(String(r.river));
    await this.app.locator('#sm').fill(String(r.rain));
    await this.app.locator('#sv').fill(String(r.rise));
    await this.app.locator('#sf').fill(String(r.forecast ?? 40));
    await this.app.locator('#so').setChecked(r.working ?? true);
    await this.app.getByRole('button', { name: 'Send reading', exact: true }).click();
    const response = await this.sensorResponse.innerText();
    note('evidence',
      `${await this.clock.innerText()} ${r.station} ${STATIONS[r.station]}: river ${r.river} m, rain ${r.rain} mm/h, ` +
      `rise ${r.rise} m/h, forecast ${r.forecast ?? 40} mm, working ${r.working ?? true} => ${response}`);
    return response;
  }

  /** The text the Sensors view shows when it has determined a level for the station's area. */
  levelText(station: Station, level: Level): RegExp {
    const area = STATIONS[station].replace(/[()]/g, '\\$&');
    return new RegExp(`^\\s*Computed level:\\s*${level}\\s+for ${area}\\s*$`, 'i');
  }

  /** UI-03: record the pending alerts, issued alerts and audit log as evidence. */
  async recordDashboard() {
    await this.openView('SDMU dashboard');
    const pending = (await this.pending.innerText()).split('\n')[0];
    const issued = (await this.issued.innerText()).replace(/\n/g, ' / ');
    const audit = (await this.auditLog.innerText()).replace(/\n/g, ' / ');
    note('evidence', `Dashboard: pending [${pending}]; issued [${issued}]; audit [${audit}]`);
  }

  /** UI-01: register a dummy subscriber and add the locations to watch. */
  async registerSubscriber(s: { phone: string; language: string; channel: string; areas: string[] }) {
    await this.openView('Subscriber app');
    await this.app.locator('#ph').fill(s.phone);
    await this.app.locator('#lg').selectOption({ label: s.language });
    await this.app.locator('#ch').selectOption({ label: s.channel });
    await this.app.getByRole('button', { name: 'Register', exact: true }).click();
    for (const area of s.areas) {
      await this.app.locator('#la').selectOption({ label: area });
      await this.app.getByRole('button', { name: 'Add location', exact: true }).click();
    }
  }

  /** UI-04: submit a volunteer flood report (the photo is a simulated checkbox). */
  async submitVolunteerReport(r: { area: string; depth: string; description: string; photo: boolean }) {
    await this.openView('Volunteer');
    await this.app.locator('#va').selectOption({ label: r.area });
    await this.app.locator('#vd').selectOption({ label: r.depth });
    await this.app.locator('#vt').fill(r.description);
    await this.app.locator('#vp').setChecked(r.photo);
    await this.app.getByRole('button', { name: 'Submit report', exact: true }).click();
  }
}
