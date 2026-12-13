// TP-01-004 / TC-01-004 - "Additional timestamp and record access required"
// The Sensors view has no timestamp field and no view lists stored readings.
import { test } from '@playwright/test';

const REASON =
  'COULD NOT BE TESTED: the Sensors view has no timestamp input and the build has no stored-reading view, so the 08:00/08:05 readings cannot be set and the record count cannot be seen';

test.describe('TC-01-004 Verify a reading sent twice with the same station and timestamp is stored once.', () => {
  test('TC-01-004 #1 3.0 m at 08:00 and 3.1 m at 08:05 are both stored', async () => {
    test.skip(true, REASON);
  });
  test('TC-01-004 #2 3.0 m at 08:00 sent again is stored once', async () => {
    test.skip(true, REASON);
  });
});
