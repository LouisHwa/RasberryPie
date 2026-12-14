// TP-02-008 / TC-02-008 - "Conditional mock or supporting fixture"
// Both steps start from an all-clear proposal. The TPS says: if no proposal can be established, record Could Not Be Tested.
import { test } from '@playwright/test';

test.describe('TC-02-008 Verify a rejected all-clear leaves the alert active, and no response for 60 minutes sends the all-clear to another authorised officer.', () => {
  test('TC-02-008 #1 rejected all-clear leaves the alert active', async () => {
    test.skip(true, 'COULD NOT BE TESTED: blocked by BUG-TBD (no all-clear is ever proposed, see TC-02-007 #1), so there is nothing to reject');
  });
  test('TC-02-008 #2 no response in 60 minutes sends the all-clear to another officer', async () => {
    test.skip(true, 'COULD NOT BE TESTED: blocked by BUG-TBD (no all-clear is ever proposed, see TC-02-007 #1); the build also has no officer accounts');
  });
});
