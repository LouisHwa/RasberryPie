// TP-03-004 / TC-03-004 - "Manual/supporting tool"
import { test } from '@playwright/test';

test.describe('TC-03-004 Verify single and multipart SMS handling around the 160-character GSM-7 limit, with the reference number and 24-hour time in the first segment', () => {
  test('TC-03-004 #1 160 GSM-7 characters are sent in one segment', async () => {
    test.skip(true, 'COULD NOT BE TESTED: no template injection to set the message to 160 characters, and Bahasa Indonesia has no supported fixture');
  });

  test('TC-03-004 #2 161 GSM-7 characters are sent in multiple segments', async () => {
    test.skip(true, 'COULD NOT BE TESTED: no template injection to set the message to 161 characters, no view of each segment, and Bahasa Indonesia has no supported fixture');
  });
});
