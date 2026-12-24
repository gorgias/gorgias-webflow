const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');

const SIGNUP = process.env.SIGNUP_SCRIPT || path.join(__dirname, '..', 'src', 'js', 'signup-3.js');
const TOKEN = 'x-account-manager-session-token';

// Runs the page's own request code against a fake Account Manager, which sends back the session it received, as the
// real one does, after `delays[endpoint]` ms (never, when there is no delay).
function signupPage(delays) {
  const source = fs.readFileSync(SIGNUP, 'utf8');
  const code = source.slice(source.indexOf('const SESSION_TOKEN_KEY'), source.indexOf('function processURLSearchParams'));
  const store = {};
  const received = [];
  const localStorage = { getItem: (key) => store[key] ?? null, setItem: (key, value) => { store[key] = value; } };
  const $ = {
    ajax(options) {
      const headers = {};
      options.beforeSend({ setRequestHeader: (name, value) => { headers[name] = value; } });
      const session = JSON.parse(headers[TOKEN] || '{}');
      received.push({ url: options.url, session: { ...session } });
      if (options.url === 'init') { session.tags = 'claude.ai'; }
      if (options.url === 'submit') { session.signup = 'created'; }
      const jqXHR = { getResponseHeader: () => JSON.stringify(session) };
      if (delays[options.url] === undefined) { return; }
      setTimeout(() => {
        if (options.url === 'refused') { options.error(jqXHR, 'error'); } else { options.success({}, 'success', jqXHR); }
        options.complete(jqXHR);
      }, delays[options.url]);
    },
  };
  const post = new Function('window', '$', 'updateLinksForSession', code + '\nreturn post;')({ localStorage }, $, () => {});
  return { post, received, session: () => JSON.parse(store[TOKEN] || '{}') };
}

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const noop = () => {};

test('a check still running when the tags are saved does not erase them', async () => {
  const page = signupPage({ check: 60, init: 10 });
  page.post('check', {}, noop);
  await wait(5);
  page.post('init', {}, noop);
  await wait(120);
  assert.equal(page.session().tags, 'claude.ai');
});

test('a check started just before submitting does not erase the signup', async () => {
  const page = signupPage({ init: 5, check: 60, submit: 10 });
  page.post('init', {}, noop);
  page.post('check', {}, noop);
  page.post('submit', {}, noop);
  await wait(130);
  assert.deepEqual(page.session(), { tags: 'claude.ai', signup: 'created' });
});

test('a request sent from a success callback carries the new session', async () => {
  const page = signupPage({ submit: 5, account: 5 });
  page.post('submit', {}, () => page.post('account', {}, noop));
  await wait(50);
  assert.deepEqual(page.received.at(-1), { url: 'account', session: { signup: 'created' } });
});

test('a refused request reports its error and lets the next one go', async () => {
  const page = signupPage({ refused: 5, submit: 5 });
  let refused = 0;
  page.post('refused', {}, noop, () => { refused += 1; });
  page.post('submit', {}, noop);
  await wait(50);
  assert.equal(refused, 1);
  assert.equal(page.session().signup, 'created');
});

test('a request that never answers only holds the next one for 10 seconds', async (t) => {
  t.mock.timers.enable({ apis: ['setTimeout'] });
  const page = signupPage({ submit: 5 });
  const settle = async () => { for (let i = 0; i < 10; i += 1) { await Promise.resolve(); } };
  page.post('hangs', {}, noop);
  page.post('submit', {}, noop);
  await settle();
  t.mock.timers.tick(9999);
  await settle();
  assert.deepEqual(page.received.map((request) => request.url), ['hangs']);
  t.mock.timers.tick(1);
  await settle();
  assert.deepEqual(page.received.map((request) => request.url), ['hangs', 'submit']);
});
