import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import { resolveTheme, themeInitScript } from '../lib/theme-preference.mjs';

test('manual preferences override system appearance, invalid preferences follow it', () => {
  for (const systemDark of [true, false]) {
    assert.equal(resolveTheme('light', systemDark), 'light');
    assert.equal(resolveTheme('dark', systemDark), 'dark');
    for (const stored of [null, '', 'unknown']) {
      assert.equal(resolveTheme(stored, systemDark), systemDark ? 'dark' : 'light');
    }
  }
});

const initialize = ({ theme = null, language = null, systemDark = false, storageBlocked = false } = {}) => {
  const classes = new Set();
  const root = { style: {}, classList: { toggle: (name, enabled) => enabled ? classes.add(name) : classes.delete(name) } };
  vm.runInNewContext(themeInitScript, {
    document: { documentElement: root },
    navigator: { language: 'zh-CN', languages: ['zh-CN', 'en'] },
    window: {
      matchMedia: () => ({ matches: systemDark }),
      localStorage: { getItem: (key) => {
        if (storageBlocked) throw new Error('Storage blocked');
        return key === 'resume-theme' ? theme : language;
      } },
    },
  });
  return { isDark: classes.has('dark'), scheme: root.style.colorScheme, language: root.lang };
};

test('startup restores appearance without changing the saved language', () => {
  assert.deepEqual(initialize({ theme: 'light', language: 'en', systemDark: true }), { isDark: false, scheme: 'light', language: 'en' });
  assert.deepEqual(initialize({ theme: 'dark', language: 'zh' }), { isDark: true, scheme: 'dark', language: 'zh-CN' });
  assert.equal(initialize({ language: 'zh-TW' }).language, 'zh-CN');
  assert.equal(initialize().language, 'en');
  assert.equal(initialize({ language: 'unknown' }).language, 'en');
});

test('startup falls back to system appearance when storage is unavailable', () => {
  for (const systemDark of [true, false]) {
    assert.deepEqual(initialize({ systemDark, storageBlocked: true }), { isDark: systemDark, scheme: systemDark ? 'dark' : 'light', language: 'en' });
    assert.equal(initialize({ systemDark }).isDark, systemDark);
  }
});
