// TP-01-009 / TC-01-009 - "Additional timing/fault fixture required"
// The station must first become faulty through 15 minutes of silence. The TPS does not allow unchecking
// "Sensor working" instead, and the forecast can only be set by sending a reading, which ends the silence.
import { test } from '@playwright/test';

const REASON =
  'COULD NOT BE TESTED: no timing/fault fixture to make a station faulty through 15 minutes of silence and then set the forecast; unchecking "Sensor working" is not an allowed substitute (TPS TP-01-009)';

test.describe('TC-01-009 Verify a faulty station uses the 24-hour forecast to decide between Warning and No data.', () => {
  test('TC-01-009 #1 faulty station with forecast 200 mm creates a Warning', async () => {
    test.skip(true, REASON);
  });
  test('TC-01-009 #2 faulty station with forecast 50 mm is No data', async () => {
    test.skip(true, REASON);
  });
  test('TC-01-009 #3 faulty station with forecast 149 mm is No data', async () => {
    test.skip(true, REASON);
  });
  test('TC-01-009 #4 faulty station with forecast 150 mm creates a Warning', async () => {
    test.skip(true, REASON);
  });
});
