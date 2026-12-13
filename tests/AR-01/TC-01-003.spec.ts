// TP-01-003 / TC-01-003 - "Additional simulator required"
// Every step needs a reading exactly 5 minutes after a 5.0 m baseline. The only clock control is
// "Advance clock 10 minutes" and readings have no timestamp field, so SPR-03 does not allow a substitute.
import { test } from '@playwright/test';

const REASON =
  'COULD NOT BE TESTED: no timer or reading-history fixture to place a reading exactly 5 minutes after the 5.0 m baseline (only "Advance clock 10 minutes" exists)';

test.describe('TC-01-003 Verify a river change of more than 2 m in 5 minutes is flagged, and a rise is only used when the next reading confirms it.', () => {
  test('TC-01-003 #1 river 6.0 m, rise of 1.0 m, is used', async () => {
    test.skip(true, REASON);
  });
  test('TC-01-003 #2 river 8.0 m, rise of 3.0 m, then 8.1 m is flagged, then confirmed and used', async () => {
    test.skip(true, REASON);
  });
  test('TC-01-003 #3 river 8.0 m, rise of 3.0 m, then 5.0 m is flagged, then discarded', async () => {
    test.skip(true, REASON);
  });
  test('TC-01-003 #4 river 2.0 m, drop of 3.0 m, is flagged and left out', async () => {
    test.skip(true, REASON);
  });
  test('TC-01-003 #5 river 2.9 m, drop of 2.1 m, is flagged and left out', async () => {
    test.skip(true, REASON);
  });
  test('TC-01-003 #6 river 3.0 m, drop of 2.0 m, is used', async () => {
    test.skip(true, REASON);
  });
  test('TC-01-003 #7 river 7.0 m, rise of 2.0 m, is used', async () => {
    test.skip(true, REASON);
  });
  test('TC-01-003 #8 river 7.1 m, rise of 2.1 m, is flagged and left out', async () => {
    test.skip(true, REASON);
  });
});
