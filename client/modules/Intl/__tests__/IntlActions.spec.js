import { expect, test } from 'vitest';

import {
  SWITCH_LANGUAGE,
  switchLanguage,
} from '../IntlActions';
import { localizationData } from '../../../../Intl/setup';

const lang = 'en';

test('should return the correct type for switchLanguage', () => {
  expect(switchLanguage(lang)).toEqual({ type: SWITCH_LANGUAGE, ...localizationData[lang] });
});
