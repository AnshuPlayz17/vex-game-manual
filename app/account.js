// Email accounts with Firebase, over plain HTTPS (no SDK). Off until app/config.js is filled in.
// Holds the login only; ui.js owns the progress and passes it in through `store`.
var Account = (function () {
  const { apiKey, projectId } = FIREBASE, on = !!(apiKey && projectId), KEY = 'cite-it-user';
  let user = null, token = null, until = 0, store = null, busy = null, again = false;
  try { user = JSON.parse(localStorage.getItem(KEY)); } catch (_) {}
  const keep = u => { user = u; try { u ? localStorage.setItem(KEY, JSON.stringify(u)) : localStorage.removeItem(KEY); } catch (_) {} };

  const SAY = {
    EMAIL_EXISTS: 'That email already has an account. Log in instead.',
    INVALID_LOGIN_CREDENTIALS: 'That email and password don\'t match.', EMAIL_NOT_FOUND: 'That email and password don\'t match.', INVALID_PASSWORD: 'That email and password don\'t match.',
    INVALID_EMAIL: 'Check the email address.', WEAK_PASSWORD: 'Use a longer password.', USER_DISABLED: 'This account is turned off.',
    TOO_MANY_ATTEMPTS_TRY_LATER: 'Too many tries. Wait a few minutes, then try again.', OPERATION_NOT_ALLOWED: 'Email login isn\'t turned on in Firebase yet.',
    CREDENTIAL_TOO_OLD_LOGIN_AGAIN: 'Log out, log in again, then delete the account.'
  };
  const fail = code => Object.assign(new Error(SAY[code] || 'That didn\'t work. Try again.'), { code });

  async function call(url, opt) {
    let r;
    try { r = await fetch(url, opt); } catch (_) { throw Object.assign(new Error('Can\'t reach the server. Check your connection.'), { code: 'OFFLINE' }); }
    const body = await r.json().catch(() => ({}));
    if (r.ok) return body;
    throw Object.assign(fail(String((body.error || {}).message || '').split(' ')[0]), { status: r.status });
  }
  const auth = (what, body) => call(`https://identitytoolkit.googleapis.com/v1/accounts:${what}?key=${encodeURIComponent(apiKey)}`,
    { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });

  async function enter(what, email, password) {
    const r = await auth(what, { email, password, returnSecureToken: true });
    token = r.idToken; until = Date.now() + (r.expiresIn - 60) * 1000;
    keep({ email: r.email, uid: r.localId, refresh: r.refreshToken });
    return sync().catch(() => {}); // logged in either way; the next save tries again
  }

  async function fresh() {
    if (token && Date.now() < until) return token;
    try {
      const r = await call(`https://securetoken.googleapis.com/v1/token?key=${encodeURIComponent(apiKey)}`,
        { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams({ grant_type: 'refresh_token', refresh_token: user.refresh }) });
      token = r.id_token; until = Date.now() + (r.expires_in - 60) * 1000;
      keep({ ...user, refresh: r.refresh_token });
      return token;
    } catch (e) {
      if (['TOKEN_EXPIRED', 'USER_NOT_FOUND', 'USER_DISABLED', 'INVALID_REFRESH_TOKEN'].includes(e.code)) leave();
      throw e;
    }
  }
  const leave = () => { token = null; keep(null); };

  // Read the saved copy, combine it with this device, then write the result back.
  async function once() {
    const doc = `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(projectId)}/databases/(default)/documents/citeItProgress/${encodeURIComponent(user.uid)}`;
    const headers = { Authorization: 'Bearer ' + await fresh(), 'Content-Type': 'application/json' };
    let saved = null;
    try { saved = JSON.parse((await call(doc, { headers })).fields.data.stringValue); } catch (e) { if (e.status !== 404 && !(e instanceof SyntaxError) && !(e instanceof TypeError)) throw e; }
    if (!user) return;
    if (saved) store.set(Engine.merge(store.get(), saved));
    await call(doc, { method: 'PATCH', headers, body: JSON.stringify({ fields: { data: { stringValue: JSON.stringify(store.get()) } } }) });
  }
  function sync() {
    if (!on || !user) return Promise.resolve();
    if (busy) { again = true; return busy; }
    busy = (async () => { do { again = false; await once(); } while (again && user); })().finally(() => { busy = null; });
    return busy;
  }

  return {
    on, sync, leave, start: s => { store = s; }, user: () => on && user,
    logIn: (e, p) => enter('signInWithPassword', e, p), signUp: (e, p) => enter('signUp', e, p),
    forgot: email => auth('sendOobCode', { requestType: 'PASSWORD_RESET', email }).catch(e => { if (e.code !== 'EMAIL_NOT_FOUND') throw e; }),
    async remove() {
      const t = await fresh(), uid = user.uid;
      await call(`https://firestore.googleapis.com/v1/projects/${encodeURIComponent(projectId)}/databases/(default)/documents/citeItProgress/${encodeURIComponent(uid)}`, { method: 'DELETE', headers: { Authorization: 'Bearer ' + t } });
      await auth('delete', { idToken: t });
      leave();
    }
  };
})();
