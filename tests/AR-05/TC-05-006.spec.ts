// TP-05-006 / TC-05-006 - "Additional WRA/planner fixture required"
import { test } from '@playwright/test';

test.describe('TC-05-006 Verify historical dry year comparisons (1998 to present), 2009 to 2010 data gap marking and PDF export.', () => {
  test('TC-05-006 #1 year 1997 is rejected or unavailable', async () => {
    test.skip(true, 'COULD NOT BE TESTED: the build has no water allocation view or WRA planner access; no historical comparison');
  });

  test('TC-05-006 #2 years 1998 and 2016 load and compare', async () => {
    test.skip(true, 'COULD NOT BE TESTED: the build has no water allocation view or WRA planner access; no historical comparison');
  });

  test('TC-05-006 #3 years 2009 and 2010 are marked as incomplete', async () => {
    test.skip(true, 'COULD NOT BE TESTED: the build has no water allocation view or WRA planner access; no historical comparison');
  });

  test('TC-05-006 #4 comparison is exported as a PDF', async () => {
    test.skip(true, 'COULD NOT BE TESTED: the build has no water allocation view or WRA planner access; no PDF export');
  });
});
