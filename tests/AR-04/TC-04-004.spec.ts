// TP-04-004 / TC-04-004 - "Manual partial mock candidate"
import { test } from '@playwright/test';

test.describe('TC-04-004 Verify the official Bahasa Malaysia place name is used only when no official name exists in the selected language.', () => {
  test('TC-04-004 #1 Tamil Danger alert shows the official Bahasa Malaysia name for Kampung Hulu Kelana', async () => {
    test.skip(true, 'MANUAL: a tester compares the displayed name with the official-name mapping, which needs the approved fixture');
  });

  test('TC-04-004 #2 Mandarin alert shows the official Mandarin name', async () => {
    test.skip(true, 'MANUAL: a tester compares the displayed name with the official-name mapping, which needs the approved fixture');
  });
});
