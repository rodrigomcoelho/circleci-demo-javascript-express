import { expect, test } from 'vitest';
import intlReducer from '../IntlReducer';
import { switchLanguage } from '../IntlActions';
import { localizationData, enabledLanguages } from '../../../../Intl/setup';

const reducerTest = (reducer, state, action, result) => expect(reducer(state, action)).toEqual(result);

test('action for SWITCH_LANGUAGE is working', () => {
  reducerTest(
    intlReducer,
    { locale: 'en', enabledLanguages, ...localizationData.en },
    switchLanguage('fr'),
    { locale: 'fr', enabledLanguages, ...localizationData.fr }
  );
});
