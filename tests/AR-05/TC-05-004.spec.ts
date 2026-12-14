// TP-05-004 / TC-05-004 - "Additional WRA/planner fixture required"
import { test } from '@playwright/test';

test.describe('TC-05-004 Verify water allocation priority percentages must each be 0% to 100% and total 100%.', () => {
  test('TC-05-004 #1 total 99% is rejected', async () => {
    test.skip(true, 'COULD NOT BE TESTED: the build has no water allocation view or WRA planner access');
  });

  test('TC-05-004 #2 total 100% is accepted', async () => {
    test.skip(true, 'COULD NOT BE TESTED: the build has no water allocation view or WRA planner access');
  });

  test('TC-05-004 #3 total 101% is rejected', async () => {
    test.skip(true, 'COULD NOT BE TESTED: the build has no water allocation view or WRA planner access');
  });

  test('TC-05-004 #4 Domestic -1% is rejected', async () => {
    test.skip(true, 'COULD NOT BE TESTED: the build has no water allocation view or WRA planner access');
  });

  test('TC-05-004 #5 Domestic 0% is accepted', async () => {
    test.skip(true, 'COULD NOT BE TESTED: the build has no water allocation view or WRA planner access');
  });
});
