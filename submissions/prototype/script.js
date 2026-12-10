// Prototype helpers only. No backend: fake accounts, fake logins, state kept in this tab's sessionStorage.
const params = new URLSearchParams(location.search);
const role = document.body.dataset.role || 'customer';

const DATA = {
  accounts: {
    'SR-1001': { dob: '1985-03-14', flag: 'N', balance: 1240.5, due: '2027-01-15', lastPromise: '2027-01-08', status: 'Open, no promise on record',
      history: [
        ['2026-11-18 09:00', 'Letter', 'Reminder letter sent', ''],
        ['2026-11-25 14:02', 'Portal', 'Login failed', 'Details did not match (1 of 2)'],
        ['2026-11-25 14:03', 'Portal', 'Login failed', 'Details did not match (2 of 2)'],
        ['2026-11-25 14:03', 'System', 'Context pack sent to a representative', 'Identity check'],
        ['2026-11-26 10:15', 'Phone', 'Representative call', 'No promise recorded'] ] },
    'SR-1002': { dob: '1979-11-02', flag: 'Y', balance: 2915, due: '2026-12-20', lastPromise: '2026-12-13', status: 'Open, rep-led',
      history: [['2026-11-20 09:00', 'Letter', 'Reminder letter sent', '']] },
    'SR-1003': { dob: '1990-07-23', flag: 'N', balance: 386.2, due: '2027-01-31', lastPromise: '2027-01-24', status: 'Open, no promise on record',
      history: [['2026-12-01 09:00', 'Letter', 'Reminder letter sent', '']] }
  },
  rep: { id: 'REP-01', password: 'demo-pass' }
};

const load = () => JSON.parse(sessionStorage.getItem('sr-demo') || '{"log":{},"promise":{},"plan":{},"custTries":0,"repTries":0}');
const save = (s) => sessionStorage.setItem('sr-demo', JSON.stringify(s));
const state = load();
const today = new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString();
const stamp = () => today.slice(0, 10) + ' ' + new Date().toTimeString().slice(0, 5);
const money = (n) => '£' + n.toLocaleString('en-GB', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const longDate = (iso) => new Date(iso + 'T00:00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

// The account in view: the verified customer, or the account the rep has opened.
const acctId = () => (role === 'rep' ? state.repAcct : state.custAcct);
const acct = () => DATA.accounts[acctId()];

function logEvent(id, channel, event, detail, key) {
  if (!DATA.accounts[id]) return;
  const list = (state.log[id] = state.log[id] || []);
  if (key && list.length && list[list.length - 1][4] === key) return;
  list.push([stamp(), channel, event, detail || '', key || '']);
  save(state);
}

function go(url) { save(state); location.href = url; }

// Page guards
if (document.body.dataset.clear === 'customer') { state.custAcct = null; save(state); }
if (document.body.dataset.clear === 'rep') { state.repAcct = null; save(state); }
const need = document.body.dataset.need;
if (need === 'customer' && !state.custAcct) location.replace('verify.html');
if (need === 'rep' && !state.rep) location.replace('rep-login.html');
if (need === 'repAcct' && !state.repAcct) location.replace('rep-start.html');
const attempt = Number(document.body.dataset.attempt || 0);
if (attempt) {
  if (state.custTries >= 2) location.replace('routed.html?t=identity');
  else if (state.custTries + 1 !== attempt) location.replace(state.custTries ? 'verify-retry.html' : 'verify.html');
}

if (document.body.dataset.noflag && acct() && acct().flag === 'Y') location.replace('rep-exit.html?t=flag');

document.querySelectorAll('[data-reset-link]').forEach((a) => a.addEventListener('click', (e) => {
  e.preventDefault(); sessionStorage.removeItem('sr-demo'); location.href = a.getAttribute('href');
}));

// Variant helpers (unchanged behaviour)
document.querySelectorAll('[data-e]').forEach((el) => { el.hidden = el.dataset.e !== params.get('e'); });
const variant = params.get('t');
if (variant) document.querySelectorAll('[data-t]').forEach((el) => { el.hidden = el.dataset.t !== variant; });

// Page-level events
const onLoad = document.body.dataset.log;
if (onLoad === 'routed') {
  const who = state.custAcct || state.lastRef;
  const reason = { identity: 'Identity check', window: 'Date outside the allowed window', person: 'Customer asked to talk to a person', else: 'Request the portal cannot take' }[variant] || '';
  logEvent(who, 'System', 'Context pack sent to a representative', reason, 'pack-' + variant);
}
if (onLoad === 'abandoned' && state.custAcct) logEvent(state.custAcct, 'Portal', 'Session ended, nothing saved', 'Customer left part-way through a promise', 'abandon');
if (onLoad === 'rep-exit' && state.repAcct && variant !== 'identity') {
  logEvent(state.repAcct, 'Phone', 'Handled rep-led', variant === 'flag' ? 'Promise form not opened' : 'Option selected, no promise saved', 'rep-exit-' + variant);
}

// Fill placeholders
document.querySelectorAll('[data-fill]').forEach((el) => {
  const what = el.dataset.fill;
  if (what === 'acct') el.textContent = acctId() || (role === 'rep' ? state.lastRepRef : state.lastRef) || 'Not verified';
  if (what === 'rep') el.textContent = state.rep || DATA.rep.id;
  if (what === 'date' && params.get('date')) el.textContent = longDate(params.get('date'));
  if (['owner', 'action', 'due'].includes(what) && params.get(what)) el.textContent = what === 'due' ? longDate(params.get(what)) : params.get(what);
  if (what === 'plan' && params.get('plan')) el.textContent = params.get('plan') + ' months, ' + money(acct().balance / Number(params.get('plan'))) + ' a month';
  if (what === 'last' && acct()) el.textContent = longDate(acct().lastPromise);
});

// Date inputs follow the account's last allowed promise date (demo value, window TBC)
document.querySelectorAll('input[type=date][data-window]').forEach((i) => {
  if (acct()) { i.min = today.slice(0, 10); i.max = acct().lastPromise; }
});

function statusText() {
  const id = acctId();
  if (state.plan[id]) return 'Payment plan selected: ' + state.plan[id] + ' months';
  if (state.promise[id]) return 'Promise to pay recorded for ' + longDate(state.promise[id]);
  return acct().status;
}

const summary = document.getElementById('summary');
if (summary && acct()) {
  const a = acct();
  const rows = [
    ['Account reference', acctId()],
    ['Outstanding balance', money(a.balance)],
    ['Payment due date', longDate(a.due)],
    ['Last allowed date for a promise to pay', longDate(a.lastPromise) + ' (demo value, window TBC)'],
    ['Status', statusText()]
  ];
  if (role === 'rep') rows.push(['risk_flag (internal, never shown to the customer)', a.flag]);
  summary.innerHTML = '<table>' + rows.map((r) => '<tr><th>' + r[0] + '</th><td>' + esc(r[1]) + '</td></tr>').join('') + '</table>';
}

const plan = document.getElementById('plan');
if (plan && acct()) {
  if (acct().flag !== 'N') plan.hidden = true;
  plan.querySelectorAll('option[value]:not([value=""])').forEach((o) => {
    o.textContent = o.dataset.label + ': ' + money(acct().balance / Number(o.value)) + ' a month';
  });
}

const historyBox = document.getElementById('history');
if (historyBox && acct()) {
  const rows = acct().history.concat(state.log[acctId()] || []).sort((x, y) => (x[0] < y[0] ? 1 : x[0] > y[0] ? -1 : 0));
  historyBox.innerHTML = '<table><tr><th>When</th><th>Channel</th><th>Event</th><th>Detail</th></tr>' +
    rows.map((r) => '<tr><td>' + esc(r[0]) + '</td><td>' + esc(r[1]) + '</td><td>' + esc(r[2]) + '</td><td>' + esc(r[3]) + '</td></tr>').join('') + '</table>';
}

// Test logins shown in the annotation panel
document.querySelectorAll('[data-testlogins]').forEach((el) => {
  const kind = el.dataset.testlogins;
  const dob = (iso) => longDate(iso);
  let html = '<h3>Test logins (fake, demo only)</h3>';
  if (kind === 'rep' || kind === 'both') html += '<table><tr><th>Rep staff ID</th><th>Password</th></tr><tr><td>' + DATA.rep.id + '</td><td>' + DATA.rep.password + '</td></tr></table>';
  if (kind === 'customer' || kind === 'both') {
    html += '<table><tr><th>Account reference</th><th>Date of birth</th><th>Result</th></tr>' + Object.entries(DATA.accounts).map(([id, a]) =>
      '<tr><td>' + id + '</td><td>' + dob(a.dob) + '</td><td>' + (a.flag === 'Y' ? 'Verifies, then rep-led (risk_flag Y)' : 'Verifies, risk_flag N') + '</td></tr>').join('') + '</table>' +
      '<p>Any other values fail. Two failures in a row hand the case to a rep.</p>';
  }
  el.innerHTML = html;
});

// Forms
const known = (ref, dob) => { const a = DATA.accounts[ref.trim().toUpperCase()]; return a && a.dob === dob ? ref.trim().toUpperCase() : null; };

const handlers = {
  'customer-login': (f, v) => {
    const id = known(v.ref, v.dob);
    state.lastRef = DATA.accounts[v.ref.trim().toUpperCase()] ? v.ref.trim().toUpperCase() : state.lastRef;
    if (id) {
      state.custAcct = id; state.custTries = 0;
      logEvent(id, 'Portal', 'Login successful', '', null);
      if (DATA.accounts[id].flag === 'Y') { logEvent(id, 'System', 'Passed to a representative', '', 'flag-route'); return go('routed.html?t=flag'); }
      return go('account.html');
    }
    state.custTries += 1;
    logEvent(state.lastRef, 'Portal', 'Login failed', 'Details did not match (' + state.custTries + ' of 2)', null);
    if (state.custTries >= 2) return go('routed.html?t=identity');
    return go('verify-retry.html');
  },
  'rep-login': (f, v) => {
    if (v.staff.trim().toUpperCase() === DATA.rep.id && v.password === DATA.rep.password) { state.rep = DATA.rep.id; state.repAcct = null; state.repTries = 0; return go('rep-start.html'); }
    const box = f.querySelector('.error[data-fail]'); box.hidden = false; box.textContent = 'Sign-in failed. Check the staff ID and password.';
  },
  'rep-verify': (f, v) => {
    const id = known(v.ref, v.dob);
    const ref = v.ref.trim().toUpperCase();
    if (id) { state.repAcct = id; state.repTries = 0; logEvent(id, 'Phone', 'Caller verified by ' + state.rep, '', null); return go('rep-account.html'); }
    state.repTries += 1;
    state.repAcct = null;
    state.lastRepRef = ref;
    logEvent(ref, 'Phone', 'Caller verification failed', 'By ' + state.rep + ' (' + state.repTries + ' of 2)', null);
    if (state.repTries >= 2) { state.repTries = 0; return go('rep-exit.html?t=identity'); }
    const box = f.querySelector('.error[data-fail]'); box.hidden = false;
    box.textContent = 'Details do not match. Attempt 2 of 2. Ask the caller to confirm them again.'; save(state);
  },
  plan: (f, v) => {
    state.plan[state.custAcct] = v.plan;
    logEvent(state.custAcct, 'Portal', 'Payment plan selected', v.plan + ' months, ' + money(acct().balance / Number(v.plan)) + ' a month', null);
    go('plan-confirmation.html?plan=' + encodeURIComponent(v.plan));
  },
  promise: (f, v) => {
    const id = acctId();
    if (v.date < today.slice(0, 10) || v.date > acct().lastPromise) {
      logEvent(id, role === 'rep' ? 'Phone' : 'Portal', 'Promise not saved', 'Date outside the allowed window', null);
      return role === 'rep' ? go('rep-form.html?e=window') : go('routed.html?t=window');
    }
    state.promise[id] = v.date;
    logEvent(id, role === 'rep' ? 'Phone' : 'Portal', 'Promise to pay recorded', longDate(v.date) + (role === 'rep' ? ', entered by ' + state.rep : ''), null);
    const q = new URLSearchParams({ date: v.date, owner: v.owner || '', action: v.action || '', due: v.due || '' });
    go((role === 'rep' ? 'rep-confirmation.html?' : 'confirmation.html?') + q);
  }
};

document.querySelectorAll('form[data-check]').forEach((form) => {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const missing = [...form.querySelectorAll('[data-need]')].filter((i) => !i.value.trim());
    const box = form.querySelector('.error[data-missing]');
    if (missing.length) {
      box.hidden = false;
      box.textContent = 'Not saved. ' + missing.map((i) => i.dataset.need).join(' ');
      return;
    }
    const values = {};
    new FormData(form).forEach((val, key) => { values[key] = String(val); });
    const run = handlers[form.dataset.handler];
    if (run) run(form, values); else form.submit();
  });
});
