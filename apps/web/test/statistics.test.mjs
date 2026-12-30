import assert from 'node:assert/strict';
import test from 'node:test';
import { profile } from '../components/glimt-pages.ts';
import { mountGlimt } from '../lib/glimt-7dcbf281eb4a.js';

test('paused profile limits copy results to pages with installation commands', () => {
  assert.equal(profile.enabled, false);
  assert.equal(profile.goal, 'install_copied');
  assert.deepEqual(Object.keys(profile.pages), ['/', '/how-it-works', '/faq', '/troubleshooting', '/offers']);
  for (const [path, actions] of Object.entries(profile.pages)) {
    assert.equal(actions.includes(profile.goal), path !== '/offers');
    assert.equal(actions.includes('install_click'), path !== '/offers');
    assert.equal(actions.length, new Set(actions).size);
    assert.ok(actions.length <= 5);
  }
});

// Exercise the vendored client without a browser, real storage or a network.
function fixture(t, privacy = {}) {
  const values = new Map();
  const calls = [];
  const globals = {
    window: new EventTarget(),
    document: Object.assign(new EventTarget(), { visibilityState: 'visible', referrer: 'https://google.com/PRIVATE' }),
    navigator: privacy,
    location: new URL(profile.origin + '/?utm_campaign=github&utm_medium=email&q=PRIVATE'),
    localStorage: {
      getItem: key => values.get(key) ?? null,
      setItem: (key, value) => values.set(key, value),
      removeItem: key => values.delete(key)
    },
    fetch: async (url, options) => calls.push({ url, options, event: JSON.parse(options.body) })
  };
  for (const [key, value] of Object.entries(globals)) {
    const original = Object.getOwnPropertyDescriptor(globalThis, key);
    Object.defineProperty(globalThis, key, { configurable: true, value });
    t.after(() => original ? Object.defineProperty(globalThis, key, original) : delete globalThis[key]);
  }
  const client = mountGlimt({ ...profile, collector: 'https://stats.invalid' });
  t.after(() => client.destroy());
  return { client, calls, values };
}

test('one visible view, fixed actions, internal navigation and excluded routes', t => {
  const { client, calls, values } = fixture(t);
  document.visibilityState = 'hidden';
  client.page('/');
  assert.equal(calls.length, 0);
  document.visibilityState = 'visible';
  document.dispatchEvent(new Event('visibilitychange'));
  client.page('/');
  client.track('PRIVATE');
  client.track('install_click');
  client.track('install_copied');
  client.leave();
  location.pathname = '/offers';
  client.page('/offers');
  client.track('install_copied');
  client.track('offer_click');
  for (const path of ['/privacy', '/offers/PRIVATE', '/admin/login', '/admin', '/wallet', '/orders']) {
    location.pathname = path;
    client.page(path);
    client.track('offer_click');
  }
  assert.deepEqual(calls.map(c => c.event.action), [null, 'install_click', 'install_copied', null, 'offer_click']);
  assert.equal(calls[0].event.source, 'email');
  assert.equal(calls[0].event.campaign, 'github');
  assert.equal(calls[0].event.referrer, 'google');
  assert.equal(calls[2].event.view, calls[0].event.view);
  assert.equal(calls[3].event.source, 'internal');
  assert.equal(calls[3].event.campaign, null);
  for (const { url, options } of calls) {
    assert.equal(url, 'https://stats.invalid/v3/event');
    assert.equal(options.credentials, 'omit');
    assert.equal(options.referrerPolicy, 'no-referrer');
    assert.doesNotMatch(options.body, /PRIVATE/);
  }
  assert.equal(values.size, 0);
});

test('opt-out cancels pending requests and blocks later events across tabs', t => {
  const { client, calls, values } = fixture(t);
  client.page('/');
  const key = 'glimt-opt-out:nanobazaar';
  values.set(key, '1');
  window.dispatchEvent(Object.assign(new Event('storage'), { key }));
  assert.ok(calls[0].options.signal.aborted);
  client.track('install_copied');
  assert.equal(client.setOptOut(false), 'on');
  assert.equal(values.size, 0);
  assert.equal(client.setOptOut(true), 'off');
  assert.equal(values.get(key), '1');
  client.page('/');
  assert.equal(calls.length, 1);
});

for (const privacy of [{ doNotTrack: '1' }, { globalPrivacyControl: true }]) {
  test(Object.keys(privacy)[0] + ' overrides preferences', t => {
    const { client, calls } = fixture(t, privacy);
    assert.equal(client.setOptOut(false), 'blocked');
    client.page('/');
    assert.equal(calls.length, 0);
  });
}

test('prior refusal and storage failure stop collection', t => {
  const { client, calls, values } = fixture(t);
  values.set('glimt-consent:nanobazaar', JSON.stringify({ choice: 'denied', expires: Date.now() + 60000 }));
  assert.equal(client.status(), 'blocked');
  client.page('/');
  localStorage.getItem = () => { throw Error('unavailable'); };
  assert.equal(client.status(), 'storage');
  client.page('/');
  assert.equal(calls.length, 0);
});

test('installation checks send the proposed public profile without counting views', t => {
  const { calls } = fixture(t);
  location.hash = '#glimt-check=' + 'a'.repeat(64);
  const check = mountGlimt({ ...profile, site: 'testsite', collector: 'https://stats.invalid' });
  try {
    check.page('/');
    check.track('install_click');
    assert.equal(calls.length, 1);
    assert.equal(calls[0].url, 'https://stats.invalid/v3/check');
    assert.deepEqual(calls[0].event.campaigns, [...profile.campaigns].sort());
    for (const [path, actions] of Object.entries(profile.pages)) {
      assert.deepEqual(calls[0].event.pages[path], [...actions].sort());
    }
  } finally {
    check.destroy();
  }
});
