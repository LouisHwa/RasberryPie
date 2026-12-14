// TP-02-009 / TC-02-009 - "Conditional mock or supporting fixture"
import { test } from '@playwright/test';

test.describe('TC-02-009 Verify a resolved alert is archived after all-clear delivery is attempted, and a cancelled alert after 24 hours.', () => {
  test('TC-02-009 #1 resolved alert is archived after the all-clear delivery attempt', async () => {
    test.skip(true, 'COULD NOT BE TESTED: blocked by BUG-TBD (no all-clear is ever proposed, see TC-02-007 #1), so no alert can reach Resolved');
  });
  test('TC-02-009 #2 cancelled alert is archived after 24 hours', async () => {
    test.skip(true, 'COULD NOT BE TESTED: the build has no archive view, and a rejected draft disappears from the dashboard, so Cancelled and Archived cannot be told apart');
  });
});
