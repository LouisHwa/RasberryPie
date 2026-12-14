// TP-04-002 / TC-04-002 - "Manual accessibility check"
import { test } from '@playwright/test';

test.describe('TC-04-002 Verify alert screens meet WCAG 2.1 Level AA for contrast, screen reader, keyboard use and 200% text scaling', () => {
  test('TC-04-002 #1 contrast is at least 4.5:1 and severity is not shown by colour only', async () => {
    test.skip(true, 'MANUAL: checked by a tester with Chrome DevTools');
  });

  test('TC-04-002 #2 screen reader announces severity, area and action without keyboard traps', async () => {
    test.skip(true, 'MANUAL: checked by a tester with a screen reader and keyboard only');
  });

  test('TC-04-002 #3 text at 200% zoom on a 360 px view reflows without clipping or overlap', async () => {
    test.skip(true, 'MANUAL: checked by a tester at 200% zoom; Burmese also needs an authorised fixture');
  });
});
