import { readLanguage, saveLanguage, translations } from '../src/translations.js';
import assert from 'node:assert/strict';
import test from 'node:test';

test('language choices persist and invalid saved values fall back to English', () => {
  const values = new Map();
  const storage = { getItem: key => values.get(key), setItem: (key, value) => values.set(key, value) };
  assert.equal(readLanguage(storage), 'en');
  for (const language of ['hi', 'fr', 'kn', 'zh-Hans', 'en']) { saveLanguage(storage, language); assert.equal(readLanguage(storage), language); }
  saveLanguage(storage, 'unknown'); assert.equal(readLanguage(storage), 'en');
  assert.equal(readLanguage({ getItem() { throw new Error('unavailable'); } }), 'en');
});

test('each language supplies homepage and carousel translations', () => {
  for (const language of ['hi', 'fr', 'kn', 'zh-Hans']) {
    assert.deepEqual(Object.keys(translations[language]).sort(), Object.keys(translations.en).sort());
    assert.equal(translations[language].titles.length, 4);
    assert.equal(translations[language].descriptions.length, 4);
    assert.notEqual(translations[language].welcomeTitle, translations.en.welcomeTitle);
  }
});
