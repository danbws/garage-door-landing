import test from 'node:test';
import assert from 'node:assert/strict';
import { PROBLEMS, TOWNS, price, validate } from '../quote.js';

const good = { name: 'Ann Lee', phone: '(555) 555-0142', town: TOWNS[0], problem: 'stuck' };
test('a complete request passes', () => assert.deepEqual(validate(good), {}));
test('phone accepts common US formats only', () => {
  for (const phone of ['5555550142', '+1 555 555 0142', '555.555.0142']) assert.equal(validate({ ...good, phone }).phone, undefined);
  for (const phone of ['', '555-0142', '25555550142', 'call me']) assert.ok(validate({ ...good, phone }).phone);
});
test('missing fields are named', () => assert.deepEqual(Object.keys(validate({})).sort(), ['name', 'phone', 'problem', 'town']));
test('every price range makes sense', () => {
  for (const p of Object.values(PROBLEMS)) assert.ok(p.low > 0 && p.high > p.low);
  assert.equal(price(PROBLEMS.new), '$1,350 to $2,900');
});
test('the price table and first answer on the page match quote.js', async () => {
  const { readFile } = await import('node:fs/promises');
  const html = await readFile(new URL('../index.html', import.meta.url), 'utf8');
  const table = html.slice(html.indexOf('<dl>'), html.indexOf('</dl>'));
  for (const p of Object.values(PROBLEMS)) assert.ok(table.includes(price(p)), p.label);
  assert.ok(html.includes(PROBLEMS.stuck.text) && html.includes(PROBLEMS.stuck.tip));
  for (const town of TOWNS) assert.ok(html.includes(town), town);
});
