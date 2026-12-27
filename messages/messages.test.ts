import { expect, it } from 'vitest';
import en from './en.json';
import es from './es.json';

function keys(messages: object, prefix = ''): string[] {
  return Object.entries(messages).flatMap(([key, value]) =>
    typeof value === 'object' ? keys(value, `${prefix}${key}.`) : [prefix + key],
  );
}

it('carries the same keys in both languages', () => {
  expect(keys(en).sort()).toEqual(keys(es).sort());
});
