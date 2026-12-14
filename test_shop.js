const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const { stripTypeScriptTypes } = require('node:module');
const { webcrypto } = require('node:crypto');
const collections = require('./catalog-data.js');

function ts(path) {
  return stripTypeScriptTypes(fs.readFileSync(path, 'utf8').replace(/^import .*;\r?\n/gm, '').replace(/^export /gm, ''));
}
function server(path, extras) {
  let handler;
  const context = vm.createContext({ Response, Request, console, crypto: webcrypto,
    Deno: { env: { get: () => 'test' }, serve: value => { handler = value; } }, ...extras });
  vm.runInContext(ts('supabase/functions/_shared/catalog.ts'), context);
  vm.runInContext(ts(path), context);
  return handler;
}

test('only drinking glasses, winter jackets and the existing mystery box can be ordered; backend prices agree', () => {
  const context = vm.createContext({ crypto: webcrypto });
  vm.runInContext(ts('supabase/functions/_shared/catalog.ts'), context);
  vm.runInContext(ts('supabase/functions/_shared/resolve-order.ts'), context);
  const backend = vm.runInContext('catalog', context);
  for (const categories of Object.values(collections)) {
    const items = categories.flatMap(c => c.items);
    assert.equal(items.length, 3);
    assert.deepEqual(items.filter(i => !i.mystery).map(i => i.id), ['glasses', 'winter_jacket']);
    assert.equal(items.filter(i => i.contents).length, 0);
    assert.equal(items.filter(i => i.mystery).length, 1);
    for (const item of items) {
      assert.equal(backend[item.id].price, item.price);
    }
  }
  assert.deepEqual(Object.keys(backend).sort(), ['glasses', 'normal_mystery', 'winter_jacket', 'winter_mystery']);
  const essentials = vm.runInContext("resolveOrder(['glasses', 'winter_jacket'])", context);
  assert.equal(essentials[0].price, 2);
  assert.equal(essentials[1].price, 5);
  assert.equal(essentials.reduce((total, item) => total + item.price, 0), 7);
  const previousPools = {
    winter: ['blanket', 'bottle', 'thermos', 'mugs', 'lamp', 'bike_lights'],
    normal: ['normal_sheets', 'normal_pillow', 'normal_blanket', 'normal_towel', 'normal_plate', 'normal_cutlery', 'normal_pot', 'normal_pan', 'normal_bottle', 'normal_adapter'],
  };
  for (const season of ['winter', 'normal']) {
    const box = collections[season].flatMap(category => category.items).find(item => item.mystery);
    assert.deepEqual(box.mysteryPool.map(item => item.id), previousPools[season]);
  }
  for (const season of ['winter', 'normal']) for (let i = 0; i < 25; i++) {
    const box = vm.runInContext(`resolveOrder(['${season}_mystery'])[0]`, context);
    assert.equal(box.contents.length, 3);
    assert.equal(new Set(box.contents.map(i => i.id)).size, 3);
    assert.equal(box.price, 15);
    const pool = collections[season].flatMap(category => category.items).find(item => item.mystery).mysteryPool;
    for (const content of box.contents) {
      const item = pool.find(item => item.id === content.id);
      assert(item);
      assert.equal(content.name, item.name);
      assert.equal(content.price, item.price);
    }
    assert(!box.contents.some(i => ['winter_jacket', 'gloves', 'thermals'].includes(i.id)));
  }
  for (const ids of [['toString'], ['bogus'], ['glasses', 'glasses'], ['scarf'], ['blanket'], ['normal_sheets'], ['winter_cozy_cabin'], ['normal_soft_landing'], []]) {
    assert.throws(() => vm.runInContext(`resolveOrder(${JSON.stringify(ids)})`, context));
  }
});

test('both languages render only the two essentials and mystery box with correct totals in both seasons', () => {
  for (const season of ['normal', 'winter']) for (const language of ['de', 'en']) {
    const nodes = new Map();
    const document = { documentElement: { lang: language, dataset: {} }, addEventListener() {},
      getElementById(id) { if (!nodes.has(id)) nodes.set(id, { innerHTML: '', textContent: '' }); return nodes.get(id); } };
    const context = vm.createContext({ document, window: { location: { search: '?season=' + season }, UNISTARTER_COLLECTIONS: collections }, URLSearchParams, Date });
    vm.runInContext(fs.readFileSync('shop.js', 'utf8'), context);
    const html = fs.readFileSync(language === 'de' ? 'index.html' : 'en.html', 'utf8');
    vm.runInContext([...html.matchAll(/<script>([\s\S]*?)<\/script>/g)][0][1], context);
    vm.runInContext('renderCatalog()', context);
    const rendered = nodes.get('catalog-container').innerHTML;
    assert.equal([...rendered.matchAll(/id="item-/g)].length, 3);
    for (const item of collections[season].flatMap(category => category.items)) {
      assert(rendered.includes(language === 'en' ? item.en : item.name));
      if (!item.mystery) assert(rendered.includes(language === 'en' ? item.enDescription : item.description));
    }
    assert(!/Frost Fighter|Cozy Cabin|Night Owl|Soft Landing|Kitchen Kickoff|Daily Essentials|item-scarf|item-normal_sheets/.test(rendered));
    vm.runInContext('cart.glasses = true', context);
    assert.equal(vm.runInContext('getTotal()', context), 2);
    vm.runInContext('cart.winter_jacket = true', context);
    assert.equal(vm.runInContext('getTotal()', context), 7);
    vm.runInContext(`cart['${season}_mystery'] = true; cart.scarf = true`, context);
    assert.equal(vm.runInContext('getTotal()', context), 22);
    assert.equal(vm.runInContext('getSelected().length', context), 3);
    assert(!/DEMO_FEED|localStorage|form-type|STARTER5/.test(html));
  }
});

test('checkout sends customer fields required by older deployments in both languages', async () => {
  for (const language of ['de', 'en']) {
    const fields = { 'form-name': ' Test Customer ', 'form-email': 'test@example.com', 'form-arrival': '2026-12-03', 'form-address': 'Test address' };
    const button = { disabled: false };
    let payload;
    const document = { documentElement: { lang: language, dataset: {} }, addEventListener() {},
      getElementById: id => ({ value: fields[id] }) };
    const context = vm.createContext({ document, URLSearchParams, Date,
      window: { location: { search: '' }, UNISTARTER_COLLECTIONS: collections,
        UNISTARTER_SUPABASE: { anonKey: 'public', checkoutFunctionUrl: 'https://example.com/checkout' } },
      alert: message => assert.fail(message),
      fetch: async (url, options) => { payload = JSON.parse(options.body); return { ok: true, json: async () => ({ url: 'https://checkout.stripe.com/test' }) }; } });
    vm.runInContext(fs.readFileSync('shop.js', 'utf8'), context);
    const html = fs.readFileSync(language === 'de' ? 'index.html' : 'en.html', 'utf8');
    vm.runInContext([...html.matchAll(/<script>([\s\S]*?)<\/script>/g)][0][1], context);
    vm.runInContext('cart.glasses = true; cart.winter_jacket = true; cart.scarf = true', context);
    context.event = { preventDefault() {}, target: { querySelector: () => button } };
    await vm.runInContext('submitOrder(event)', context);
    assert.deepEqual(payload.customer, { name: 'Test Customer', email: 'test@example.com', type: 'Customer', arrival: '2026-12-03', address: 'Test address' });
    assert.deepEqual(payload.itemIds, ['glasses', 'winter_jacket']);
    assert.equal(context.window.location.href, 'https://checkout.stripe.com/test');
  }
});

test('Stripe return URLs support local files and preserve the GitHub Pages shop path', () => {
  const context = vm.createContext({ URL, Deno: { serve() {} } });
  vm.runInContext(ts('supabase/functions/create-checkout-session/index.ts'), context);
  const storefront = 'https://boris-bot69.github.io/starter_pack_5_euro/';
  for (const origin of [null, 'null', '', 'file:///shop/index.html', 'invalid', 'https://boris-bot69.github.io']) {
    context.origin = origin;
    assert.equal(vm.runInContext('checkoutReturnBase(origin)', context), storefront);
  }
  context.origin = 'http://localhost:5500';
  assert.equal(vm.runInContext('checkoutReturnBase(origin)', context), 'http://localhost:5500/');
});

test('public endpoint filters live paid orders and excludes personal details and mystery contents', async () => {
  const filters = [];
  const query = { select(value) { assert.equal(value, 'items,total,paid_at'); return this; },
    eq(...args) { filters.push(args); return this; }, not() { return this; }, order() { return this; },
    limit(value) { assert.equal(value, 6); return Promise.resolve({ data: [{ total: 15, name: 'Private name', email: 'secret@example.com', items: [{ id: 'winter_mystery', contents: [{ id: 'scarf' }] }] }] }); } };
  const handler = server('supabase/functions/recent-payments/index.ts', { createClient: () => ({ from: () => query }) });
  const result = await (await handler(new Request('https://example.com'))).json();
  assert.deepEqual(filters, [['status', 'paid'], ['payment_live', true]]);
  assert.deepEqual(result, { payments: [{ total: 15, itemIds: ['winter_mystery'] }] });
});

test('webhook excludes unpaid checkout; handles delayed payments and database errors', async () => {
  let event, updates = [], fail = false;
  class Stripe { constructor() { this.webhooks = { constructEventAsync: async () => event }; } }
  const query = { update(data) { updates.push(data); return this; }, eq() { return this; },
    then(resolve) { return Promise.resolve({ error: fail ? new Error('Database unavailable') : null }).then(resolve); } };
  const handler = server('supabase/functions/stripe-webhook/index.ts', { Stripe, createClient: () => ({ from: () => query }), console: { error() {} } });
  const request = () => new Request('https://example.com', { method: 'POST', headers: { 'stripe-signature': 'signed' }, body: '{}' });
  event = { type: 'checkout.session.completed', livemode: true, created: 1700000000, data: { object: { id: 'cs_1', metadata: { order_id: 'order1' }, payment_status: 'unpaid' } } };
  await handler(request()); assert.equal(updates.length, 0);
  event.type = 'checkout.session.async_payment_succeeded'; event.data.object.payment_status = 'paid';
  assert.equal((await handler(request())).status, 200);
  assert.equal(updates[0].status, 'paid'); assert.equal(updates[0].payment_live, true);
  event.livemode = false; await handler(request()); assert.equal(updates[1].payment_live, false);
  fail = true; assert.notEqual((await handler(request())).status, 200);
});

test('winter defaults only in December–February and explicit collection links take precedence', () => {
  for (const month of [0, 1, 2, 6, 10, 11]) for (const search of ['', '?season=normal', '?season=winter', '?season=invalid']) {
    class FixedDate extends Date { constructor() { super(2026, month, 2); } }
    const context = vm.createContext({ document: { documentElement: { dataset: {} } }, window: { location: { search } }, URLSearchParams, Date: FixedDate });
    vm.runInContext(fs.readFileSync('shop.js', 'utf8'), context);
    const expected = search === '?season=normal' ? 'normal' : search === '?season=winter' ? 'winter' : (month === 11 || month < 2 ? 'winter' : 'normal');
    assert.equal(vm.runInContext('SHOP_SEASON', context), expected);
  }
});

test('empty or failed payment responses show honest states without fake orders', async () => {
  const feed = { textContent: '', replaceChildren() { this.textContent = ''; } };
  const context = vm.createContext({ document: { documentElement: { lang: 'en', dataset: {} }, getElementById: () => feed },
    window: { location: { search: '' }, UNISTARTER_COLLECTIONS: collections, UNISTARTER_SUPABASE: { paymentsFunctionUrl: 'https://example.com', anonKey: 'public' } },
    URLSearchParams, Date, fetch: async () => ({ ok: true, json: async () => ({ payments: [] }) }) });
  vm.runInContext(fs.readFileSync('shop.js', 'utf8'), context);
  await vm.runInContext('renderPaymentFeed()', context);
  assert.match(feed.textContent, /No confirmed payments yet/);
  context.fetch = async () => { throw new Error('Offline'); };
  await vm.runInContext('renderPaymentFeed()', context);
  assert.match(feed.textContent, /currently unavailable/);
});
