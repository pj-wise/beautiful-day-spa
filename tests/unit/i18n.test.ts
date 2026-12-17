import { describe, expect, it } from 'vitest';
import en from '../../messages/en.json';
import es from '../../messages/es.json';
import zh from '../../messages/zh-CN.json';
import { localeLabels } from '@/i18n/locales';

type Tree = { [k: string]: string | Tree };

function keys(obj: Tree, prefix = ''): string[] {
  return Object.entries(obj).flatMap(([k, v]) => (typeof v === 'string' ? [prefix + k] : keys(v, `${prefix}${k}.`)));
}

function placeholders(obj: Tree, prefix = ''): Record<string, string[]> {
  const out: Record<string, string[]> = {};
  for (const [k, v] of Object.entries(obj)) {
    if (typeof v === 'string') out[prefix + k] = [...v.matchAll(/\{(\w+)/g)].map((m) => m[1]!).sort();
    else Object.assign(out, placeholders(v, `${prefix}${k}.`));
  }
  return out;
}

describe('translations', () => {
  const base = keys(en as Tree).sort();

  it.each([
    ['es', es],
    ['zh-CN', zh],
  ])('%s has exactly the same keys as English', (_name, messages) => {
    expect(keys(messages as Tree).sort()).toEqual(base);
  });

  it.each([
    ['es', es],
    ['zh-CN', zh],
  ])('%s uses the same ICU placeholders as English', (_name, messages) => {
    expect(placeholders(messages as Tree)).toEqual(placeholders(en as Tree));
  });

  it('has no empty strings', () => {
    for (const m of [en, es, zh]) for (const v of Object.values(placeholders(m as Tree))) expect(v).toBeDefined();
    for (const m of [en, es, zh]) {
      const walk = (o: Tree): void =>
        Object.values(o).forEach((v) => (typeof v === 'string' ? expect(v.trim()).not.toBe('') : walk(v)));
      walk(m as Tree);
    }
  });

  it('labels languages by name, never by flag', () => {
    expect(Object.values(localeLabels)).toEqual(['English', 'Español', '简体中文']);
    for (const label of Object.values(localeLabels)) expect(label).not.toMatch(/\p{Regional_Indicator}/u);
  });
});
