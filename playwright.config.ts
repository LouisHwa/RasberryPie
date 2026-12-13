import { defineConfig, devices } from '@playwright/test';

// One dated folder per run, named after the area being run, e.g. 2026-12-13_01-30-00_AR-01
function stamp(): string {
  const d = new Date();
  const p = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}_${p(d.getHours())}-${p(d.getMinutes())}-${p(d.getSeconds())}`;
}
const area = process.argv.join(' ').match(/AR-0\d/)?.[0] ?? 'ALL';
process.env.BW_RUN ??= `${stamp()}_${area}`;   // shared with workers so one run = one folder
const runDir = `reports/${process.env.BW_RUN}`;

export default defineConfig({
  testDir: './tests',
  outputDir: `${runDir}/test-results`,
  timeout: 120_000,
  retries: 0,          // a retry could hide an intermittent defect
  workers: 1,          // one test at a time so tests cannot clear each other's alerts
  reporter: [
    ['list'],
    ['html', { outputFolder: `${runDir}/html`, open: 'never' }],
    ['json', { outputFile: `${runDir}/results.json` }],
  ],
  use: {
    ...devices['Desktop Chrome'],
    channel: 'chrome', // ENV-01: Google Chrome (needs Chrome installed on the laptop)
    video: 'on',
    screenshot: 'on',
    trace: 'retain-on-failure',
  },
});