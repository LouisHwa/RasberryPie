# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: AR-03\TC-03-013.spec.ts >> TC-03-013 Verify superseded alerts are shown correctly after reconnection and each notification opens the details for its own area. >> TC-03-013 #2 tapping the Work notification opens the Work Danger details
- Location: tests\AR-03\TC-03-013.spec.ts:14:3

# Error details

```
Error: tapping the notification opens the alert details page

tapping the notification opens the alert details page

expect(received).not.toBe(expected) // Object.is equality

Expected: not "Subscriber app
Mobile number
Language
English
Bahasa Malaysia
Mandarin
Tamil
Temuan
Jah Hut
Channel
Push notification
SMS
Voice call
RegisterUnsubscribe
Registered 000-0000001
Add a location to watch
Hulu Kelana (rural)
Kelana Town
Taman Sri Kelana
Bukit Orang Asli Settlement
Kelana Delta Farmland
Industrial Park
Student Hostel Zone
Riverside Heights
Add location
Kelana Town Remove
Industrial Park Remove
My alerts
DANGER Industrial Park
PUSH (08:02) DANGER alert: Industrial Park. Evacuate now.
WARNING Kelana Town
PUSH (08:01) WARNING alert: Kelana Town. Be ready to move.
Flood map
Last updated: simulated"

Call Log:
- Timeout 5000ms exceeded while waiting on the predicate
```

# Page snapshot

```yaml
- generic [ref=e1]:
  - generic [ref=e3]:
    - generic:
      - banner
    - generic [ref=e5]:
      - generic:
        - generic:
          - generic:
            - button "Skip to main content"
          - generic:
            - button "Skip to navigation"
      - generic [ref=e8]:
        - banner:
          - link "Group Assignment" [ref=e12] [cursor=pointer]:
            - /url: /view/swe3043/home
        - generic [ref=e15]:
          - main [ref=e25]:
            - heading "Mock Build Information" [level=1] [ref=e26]
          - iframe [active] [ref=e41]:
            - /baseURI: https://www.gstatic.com/atari/embeds/6b9fb607fbf83b07a41b6ce6ec116f1a/intermediate-frame-minified.html?jsh=m%3B%2F_%2Fscs%2Fabc-static%2F_%2Fjs%2Fk%3Dgapi.lb.en.smUXTMp7CeY.O%2Fd%3D1%2Frs%3DAHpOoo_-UMASGI-dbLvJPxfO6N46l3l46A%2Fm%3D__features__&r=213974488
            - iframe [active] [ref=f1e2]:
              - /baseURI: https://955117074-atari-embeds.googleusercontent.com/embeds/b7d7fb95bf528d1f5c39aace1dd829b8/inner-frame-minified.html?jsh=m%3B%2F_%2Fscs%2Fabc-static%2F_%2Fjs%2Fk%3Dgapi.lb.en.smUXTMp7CeY.O%2Fd%3D1%2Frs%3DAHpOoo_-UMASGI-dbLvJPxfO6N46l3l46A%2Fm%3D__features__
              - iframe [active] [ref=f3e2]:
                - /baseURI: https://955117074-atari-embeds.googleusercontent.com/embeds/b7d7fb95bf528d1f5c39aace1dd829b8/inner-frame-minified.html?jsh=m%3B%2F_%2Fscs%2Fabc-static%2F_%2Fjs%2Fk%3Dgapi.lb.en.smUXTMp7CeY.O%2Fd%3D1%2Frs%3DAHpOoo_-UMASGI-dbLvJPxfO6N46l3l46A%2Fm%3D__features__
                - generic [active] [ref=f4e1]:
                  - banner [ref=f4e2]:
                    - heading "BanjirWatch Build BW-0.9.3-RC1 | Staging" [level=1] [ref=f4e3]
                    - generic [ref=f4e4]: "Sungai Kelana River Basin flood early-warning platform. Simulated time: 08:02"
                  - navigation [ref=f4e5]:
                    - button "Subscriber app" [ref=f4e6] [cursor=pointer]
                    - button "Sensors" [ref=f4e7] [cursor=pointer]
                    - button "SDMU dashboard" [ref=f4e8] [cursor=pointer]
                    - button "Volunteer" [ref=f4e9] [cursor=pointer]
                  - main [ref=f4e10]:
                    - generic [ref=f4e11]:
                      - generic [ref=f4e12]:
                        - heading "Subscriber app" [level=2] [ref=f4e13]
                        - generic [ref=f4e14]:
                          - generic [ref=f4e15]:
                            - generic [ref=f4e16]: Mobile number
                            - textbox "e.g. 012-3456789" [ref=f4e17]: 000-0000001
                          - generic [ref=f4e18]:
                            - generic [ref=f4e19]: Language
                            - combobox [ref=f4e20]:
                              - option "English" [selected]
                              - option "Bahasa Malaysia"
                              - option "Mandarin"
                              - option "Tamil"
                              - option "Temuan"
                              - option "Jah Hut"
                          - generic [ref=f4e21]:
                            - generic [ref=f4e22]: Channel
                            - combobox [ref=f4e23]:
                              - option "Push notification" [selected]
                              - option "SMS"
                              - option "Voice call"
                        - button "Register" [ref=f4e24] [cursor=pointer]
                        - button "Unsubscribe" [ref=f4e25] [cursor=pointer]
                        - generic [ref=f4e26]: Registered 000-0000001
                        - generic [ref=f4e27]: Add a location to watch
                        - generic [ref=f4e28]:
                          - combobox [ref=f4e29]:
                            - option "Hulu Kelana (rural)"
                            - option "Kelana Town"
                            - option "Taman Sri Kelana"
                            - option "Bukit Orang Asli Settlement"
                            - option "Kelana Delta Farmland"
                            - option "Industrial Park" [selected]
                            - option "Student Hostel Zone"
                            - option "Riverside Heights"
                          - button "Add location" [ref=f4e30] [cursor=pointer]
                        - generic [ref=f4e31]:
                          - generic [ref=f4e32]:
                            - text: Kelana Town
                            - button "Remove" [ref=f4e33] [cursor=pointer]
                          - generic [ref=f4e34]:
                            - text: Industrial Park
                            - button "Remove" [ref=f4e35] [cursor=pointer]
                      - generic [ref=f4e36]:
                        - heading "My alerts" [level=2] [ref=f4e37]
                        - generic [ref=f4e38]:
                          - generic [ref=f4e39]:
                            - generic [ref=f4e40]: DANGER
                            - text: Industrial Park
                            - generic [ref=f4e41]: "PUSH (08:02) DANGER alert: Industrial Park. Evacuate now."
                          - generic [ref=f4e42]:
                            - generic [ref=f4e43]: WARNING
                            - text: Kelana Town
                            - generic [ref=f4e44]: "PUSH (08:01) WARNING alert: Kelana Town. Be ready to move."
                      - generic [ref=f4e45]:
                        - heading "Flood map" [level=2] [ref=f4e46]
                        - generic [ref=f4e52]: "Last updated: simulated"
        - generic [ref=e43]:
          - button [aria-hidden] [ref=e44] [cursor=pointer]
          - generic:
            - generic [ref=e50]:
              - text: Page updated
              - contentinfo
            - button "Google Sites" [ref=e52] [cursor=pointer]
            - button "Report abuse" [ref=e54] [cursor=pointer]
  - region [ref=e55]
```

# Test source

```ts
  91  |   /** SPR-01: clear the alert lists and confirm they are empty. Does not reset clock, subscribers, history or audit log. */
  92  |   async clearAllAlerts() {
  93  |     await this.openView('SDMU dashboard');
  94  |     await this.app.getByRole('button', { name: 'Clear all alerts', exact: true }).click();
  95  |     await expect(this.auditLog, `${LOST_CLICK} "Clear all alerts"`).toContainText('All alerts cleared');
  96  |     await expect(this.pending, 'SPR-01: pending list is cleared').toHaveText('None.');
  97  |     await expect(this.issued, 'SPR-01: issued list is cleared').toHaveText('None.');
  98  |   }
  99  | 
  100 |   /** SPR-03: advance the simulated clock by 10 minutes, the given number of times, recording it before and after. */
  101 |   async advanceClock10Minutes(times = 1) {
  102 |     await this.openView('SDMU dashboard');
  103 |     for (let i = 0; i < times; i++) {
  104 |       const before = await this.clock.innerText();
  105 |       await this.app.getByRole('button', { name: 'Advance clock 10 minutes', exact: true }).click();
  106 |       await expect(this.clock, 'SPR-03: clock moves').not.toHaveText(before);
  107 |       note('evidence', `Clock advanced ${before} -> ${await this.clock.innerText()}`);
  108 |     }
  109 |   }
  110 | 
  111 |   /** UI-02: send one sensor reading with exact values and record the response. */
  112 |   async sendReading(r: Reading): Promise<string> {
  113 |     await this.openView('Sensors');
  114 |     await this.app.locator('#sa').selectOption({ label: `${r.station} | ${STATIONS[r.station]}` });
  115 |     await this.app.locator('#sr').fill(String(r.river));
  116 |     await this.app.locator('#sm').fill(String(r.rain));
  117 |     await this.app.locator('#sv').fill(String(r.rise));
  118 |     await this.app.locator('#sf').fill(String(r.forecast ?? 40));
  119 |     await this.app.locator('#so').setChecked(r.working ?? true);
  120 |     const before = await this.clock.innerText();
  121 |     await this.app.getByRole('button', { name: 'Send reading', exact: true }).click();
  122 |     // Every registered reading moves the simulated clock by 1 minute.
  123 |     await expect(this.clock, `${LOST_CLICK} "Send reading"`).not.toHaveText(before);
  124 |     const response = await this.sensorResponse.innerText();
  125 |     note('evidence',
  126 |       `${await this.clock.innerText()} ${r.station} ${STATIONS[r.station]}: river ${r.river} m, rain ${r.rain} mm/h, ` +
  127 |       `rise ${r.rise} m/h, forecast ${r.forecast ?? 40} mm, working ${r.working ?? true} => ${response}`);
  128 |     return response;
  129 |   }
  130 | 
  131 |   /** The text the Sensors view shows when it has determined a level for the station's area. */
  132 |   levelText(station: Station, level: Level): RegExp {
  133 |     const area = STATIONS[station].replace(/[()]/g, '\\$&');
  134 |     return new RegExp(`^\\s*Computed level:\\s*${level}\\s+for ${area}\\s*$`, 'i');
  135 |   }
  136 | 
  137 |   /** UI-03: record the pending alerts, issued alerts and audit log as evidence. */
  138 |   async recordDashboard() {
  139 |     await this.openView('SDMU dashboard');
  140 |     const pending = (await this.pending.innerText()).split('\n')[0];
  141 |     const issued = (await this.issued.innerText()).replace(/\n/g, ' / ');
  142 |     const audit = (await this.auditLog.innerText()).replace(/\n/g, ' / ');
  143 |     note('evidence', `Dashboard: pending [${pending}]; issued [${issued}]; audit [${audit}]`);
  144 |   }
  145 | 
  146 |   /** UI-01: register a dummy subscriber and add the locations to watch. */
  147 |   async registerSubscriber(s: { phone: string; language: string; channel: string; areas: string[] }) {
  148 |     await this.openView('Subscriber app');
  149 |     await this.app.locator('#ph').fill(s.phone);
  150 |     await this.app.locator('#lg').selectOption({ label: s.language });
  151 |     await this.app.locator('#ch').selectOption({ label: s.channel });
  152 |     await this.app.getByRole('button', { name: 'Register', exact: true }).click();
  153 |     await expect(this.app.locator('#regs'), `${LOST_CLICK} "Register"`).toHaveText(`Registered ${s.phone}`);
  154 |     for (const area of s.areas) {
  155 |       await this.app.locator('#la').selectOption({ label: area });
  156 |       await this.app.getByRole('button', { name: 'Add location', exact: true }).click();
  157 |       await expect(this.savedLocations, `${LOST_CLICK} "Add location"`).toContainText(area);
  158 |     }
  159 |     note('evidence', `Registered ${s.phone}, ${s.language}, ${s.channel}; locations: ${s.areas.join(', ')}`);
  160 |   }
  161 | 
  162 |   /** UI-02/03: bring an area to a level with rainfall, approving the draft for Danger. Skips the test if it cannot be reached. */
  163 |   async setAreaLevel(station: Station, level: Level) {
  164 |     const response = await this.sendReading({ station, river: 2.5, rain: RAIN_FOR[level], rise: 0 });
  165 |     test.skip(!this.levelText(station, level).test(response),
  166 |       `COULD NOT BE TESTED: ${STATIONS[station]} could not be set to ${level} (response: ${response})`);
  167 |     if (level === 'Danger') await this.approvePendingDanger();
  168 |   }
  169 | 
  170 |   /** UI-03: approve the only pending Danger draft. */
  171 |   async approvePendingDanger() {
  172 |     await this.openView('SDMU dashboard');
  173 |     await this.pending.getByRole('button', { name: 'Approve', exact: true }).click();
  174 |     await expect(this.pending, `${LOST_CLICK} "Approve"`).toHaveText('None.');
  175 |   }
  176 | 
  177 |   /** Entries in "My alerts" for an area, a level and (optionally) a channel: PUSH, SMS or VOICE. */
  178 |   alertsFor(area: string, level: Level, channel?: 'PUSH' | 'SMS' | 'VOICE'): Locator {
  179 |     const name = area.replace(/[()]/g, '\\$&');
  180 |     const entries = this.inbox.locator('.it').filter({ hasText: new RegExp(`^\\s*${level}\\s*${name}`, 'i') });
  181 |     return channel ? entries.filter({ hasText: channel }) : entries;
  182 |   }
  183 | 
  184 |   /** Taps an entry in "My alerts" and asserts that a details page for that alert opens (US-01 AC4). */
  185 |   async expectTapOpensDetails(notification: Locator, level: string, area: string) {
  186 |     const view = this.app.locator('section:visible');
  187 |     const before = await view.innerText();
  188 |     await notification.locator('.msg').click();
  189 |     // The entry has no link or button, so any change of the visible page counts as "opened".
  190 |     await expect.poll(() => view.innerText(), { message: 'tapping the notification opens the alert details page', timeout: 5_000 })
> 191 |       .not.toBe(before);
      |            ^ Error: tapping the notification opens the alert details page
  192 |     await expect.soft(view, 'details show the level').toContainText(level);
  193 |     await expect.soft(view, 'details show the area').toContainText(area);
  194 |     await expect.soft(view, 'details show the issue time').toContainText(/\b([01]\d|2[0-3]):[0-5]\d\b/);
  195 |     await expect.soft(view, 'details show the recommended action').toContainText(/evacuate/i);
  196 |     await expect.soft(view.locator('svg'), 'details show the map').toBeVisible();
  197 |   }
  198 | 
  199 |   /** Opens the Subscriber app and records "My alerts" as evidence. */
  200 |   async recordInbox(): Promise<string> {
  201 |     await this.openView('Subscriber app');
  202 |     const text = (await this.inbox.innerText()).replace(/\n+/g, ' / ');
  203 |     note('evidence', `My alerts at ${await this.clock.innerText()}: ${text}`);
  204 |     return text;
  205 |   }
  206 | 
  207 |   /** UI-04: submit a volunteer flood report (the photo is a simulated checkbox). */
  208 |   async submitVolunteerReport(r: { area: string; depth: string; description: string; photo: boolean }) {
  209 |     await this.openView('Volunteer');
  210 |     await this.app.locator('#va').selectOption({ label: r.area });
  211 |     await this.app.locator('#vd').selectOption({ label: r.depth });
  212 |     await this.app.locator('#vt').fill(r.description);
  213 |     await this.app.locator('#vp').setChecked(r.photo);
  214 |     await this.app.getByRole('button', { name: 'Submit report', exact: true }).click();
  215 |   }
  216 | }
  217 | 
```