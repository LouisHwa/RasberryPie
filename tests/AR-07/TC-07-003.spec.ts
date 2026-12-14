// TP-07-003 / TC-07-003 - "Additional open-data fixture required" (only step 2 is in scope; steps 1, 3 and 4 are deferred)
import { test } from '@playwright/test';

test.describe('TC-07-003 Verify open data CSV downloads, the 500-household privacy rule, the daily update schedule and licence display.', () => {
  test('TC-07-003 #2 CSV has no personal identifiers and the 320-household area is merged or withheld', async () => {
    test.skip(true, 'COULD NOT BE TESTED: the build has no Open Data Portal and no CSV with the 320-household area was supplied');
  });
});
