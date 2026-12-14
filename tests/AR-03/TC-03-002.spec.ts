// TP-03-002 / TC-03-002 - "Additional offline/timing fixture required"
import { test } from '@playwright/test';

test.describe('TC-03-002 Verify missed alerts under 24 hours old appear on reconnection and alerts 24 hours old do not.', () => {
  test('TC-03-002 #1 missed alert aged 1439 minutes appears on reconnection', async () => {
    test.skip(true, 'COULD NOT BE TESTED: no offline/reconnect control, and 1439 minutes is not a multiple of 10 ("Advance clock 10 minutes" is the only time control)');
  });

  test('TC-03-002 #2 missed alert aged 1440 minutes does not appear on reconnection', async () => {
    test.skip(true, 'COULD NOT BE TESTED: no offline/reconnect control, so an alert cannot be missed and then recovered');
  });
});
