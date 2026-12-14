// TP-04-005 / TC-04-005 - "Additional template/review fixture required"
import { test } from '@playwright/test';

test.describe('TC-04-005 Verify only Temuan and Jah Hut templates reviewed by community representatives can be used in alerts.', () => {
  test('TC-04-005 #1 reviewed Temuan template is used for a Temuan subscriber', async () => {
    test.skip(true, 'COULD NOT BE TESTED: no template review flag, so the Temuan template cannot be marked as reviewed');
  });

  test('TC-04-005 #2 Jah Hut template marked not reviewed cannot be activated', async () => {
    test.skip(true, 'COULD NOT BE TESTED: no template review flag and no template activation control');
  });
});
