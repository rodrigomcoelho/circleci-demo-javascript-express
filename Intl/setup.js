// list of available languages
export const enabledLanguages = [
  'en',
  'fr',
];

// this object will have language-specific data added to it which will be placed in the state when that language is active
// if localization data get to big, stop importing in all languages and switch to using API requests to load upon switching languages
export const localizationData = {};

// use this to allow nested messages, taken from docs:
// https://github.com/yahoo/react-intl/wiki/Upgrade-Guide#flatten-messages-object
function flattenMessages(nestedMessages = {}, prefix = '') {
  return Object.keys(nestedMessages).reduce((messages, key) => {
    const value = nestedMessages[key];
    const prefixedKey = prefix ? `${prefix}.${key}` : key;

    if (typeof value === 'string') {
      messages[prefixedKey] = value; // eslint-disable-line no-param-reassign
    } else {
      Object.assign(messages, flattenMessages(value, prefixedKey));
    }

    return messages;
  }, {});
}

// app-specific language data
import enData from './localizationData/en';
localizationData.en = enData;
localizationData.en.messages = flattenMessages(localizationData.en.messages);

import frData from './localizationData/fr';
localizationData.fr = frData;
localizationData.fr.messages = flattenMessages(localizationData.fr.messages);
