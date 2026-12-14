// TP-04-001 / TC-04-001 - "Manual partial mock candidate"
import { test } from '@playwright/test';

test.describe('TC-04-001 Verify alerts in all ten languages keep Malaysian place names intact and use plain language', () => {
  test('TC-04-001 #1 subscribers in all ten languages receive the Danger alert', async () => {
    test.skip(true, 'MANUAL: a tester reads the alert in each language; the four CR-09 languages also need the dormitory manager/resident fixture');
  });

  test('TC-04-001 #2 place names stay untranslated in all ten languages', async () => {
    test.skip(true, 'MANUAL: a tester compares Sungai Kelana, Hulu Kelana and Taman Sri Kelana in each alert');
  });

  test('TC-04-001 #3 Watch, Warning and Danger templates use plain language', async () => {
    test.skip(true, 'MANUAL: a tester judges each template against the plain-language checklist');
  });
});
