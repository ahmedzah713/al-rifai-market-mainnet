// One-time 0.01 Test-Pi App-to-User reward, Pi Testnet only.
//
// Exists solely to satisfy the Developer Portal requirement of A2U
// transactions to 5 unique wallets on this Testnet app before a paired
// Mainnet app wallet can be approved. Hard-disabled unless
// PI_NETWORK=testnet, so it can never send real Pi.
//
// Secrets (PI_API_KEY, PI_APP_WALLET_SEED) are read from Netlify
// environment variables entered by the app owner. They are never
// logged or returned.
//
// Idempotency: one claim per Pi uid, recorded in Netlify Blobs.
// @netlify/blobs v9 has no conditional set (onlyIfNew), so this is a
// get-then-reserve check: two simultaneous requests from the same uid
// could both pass the check in a narrow race window. The amount is
// 0.01 Test-Pi and the endpoint is Testnet-only, so that risk is
// acceptable here; use a database with unique constraints for
// anything real.

const PI_ME_URL = 'https://api.minepi.com/v2/me';
const REWARD_AMOUNT = 0.01;
const JSON_HEADERS = { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' };

function reply(statusCode, body) {
  return { statusCode, headers: JSON_HEADERS, body: JSON.stringify(body) };
}

async function verifyPiUser(accessToken) {
  const response = await fetch(PI_ME_URL, {
    headers: { Authorization: `Bearer ${accessToken}` }
  });
  if (!response.ok) return null;
  return response.json();
}

async function openClaimStore(event) {
  // @netlify/blobs v9 is ESM; this function is CommonJS, so load it
  // dynamically (same pattern the old store.js used).
  const { connectLambda, getStore } = await import('@netlify/blobs');
  connectLambda(event);
  return getStore('a2u-test-rewards');
}

exports.handler = async (event) => {
  if (event.httpMethod !== 'POST') {
    return reply(405, { error: 'method_not_allowed', message: 'طريقة الطلب غير مسموحة.' });
  }

  // Gate 1: Testnet only. Checked before anything else so a Mainnet
  // deployment of this codebase can never send real Pi from here.
  if (process.env.PI_NETWORK !== 'testnet') {
    return reply(403, {
      error: 'a2u_testnet_only',
      message: 'هذه المكافأة الاختبارية متاحة على Pi Testnet فقط.'
    });
  }

  // Gate 2: server configuration. Name missing variables only.
  const missing = ['PI_API_KEY', 'PI_APP_WALLET_SEED'].filter((name) => !process.env[name]);
  if (missing.length) {
    return reply(503, {
      error: 'a2u_not_configured',
      message: 'مكافأة A2U الاختبارية غير مهيأة على الخادم بعد.',
      missing
    });
  }

  let accessToken = '';
  try {
    accessToken = String(JSON.parse(event.body || '{}').accessToken || '').trim();
  } catch {
    accessToken = '';
  }
  if (!accessToken) {
    const authorization = String(event.headers?.authorization || event.headers?.Authorization || '');
    accessToken = authorization.replace(/^Bearer\s+/i, '').trim();
  }
  if (!accessToken) {
    return reply(401, { error: 'access_token_required', message: 'يلزم تسجيل الدخول عبر Pi أولًا.' });
  }

  let user;
  try {
    user = await verifyPiUser(accessToken);
  } catch {
    return reply(502, { error: 'pi_api_unreachable', message: 'تعذر الوصول إلى Pi حاليًا. حاول مرة أخرى.' });
  }
  if (!user || !user.uid) {
    return reply(401, { error: 'invalid_access_token', message: 'تعذر التحقق من حساب Pi. سجّل الدخول مرة أخرى.' });
  }
  // /v2/me does not return wallet_address; Pi resolves the recipient
  // wallet from the uid when the wallet_address scope was granted.
  const claimKey = `uid:${user.uid}`;
  let store;
  let existing = null;
  try {
    store = await openClaimStore(event);
    existing = await store.get(claimKey, { type: 'json' });
  } catch (error) {
    console.error('A2U claim store unavailable:', error.message);
    return reply(503, { error: 'a2u_store_unavailable', message: 'خدمة المكافأة غير متاحة مؤقتًا. حاول مرة أخرى.' });
  }

  if (existing && existing.status === 'completed') {
    return reply(409, {
      error: 'a2u_already_claimed',
      message: 'لقد استلمت مكافأة A2U الاختبارية من قبل.',
      txid: existing.txid || null
    });
  }

  // Resume an interrupted claim instead of creating a second payment:
  // if a paymentId (and possibly a txid) was recorded, finish that one.
  let paymentId = existing?.paymentId || null;
  let txid = existing?.txid || null;

  try {
    if (!paymentId) {
      // Reserve before paying so a repeat request sees the claim.
      await store.setJSON(claimKey, {
        status: 'pending',
        username: user.username || null,
        claimedAt: new Date().toISOString()
      });
    }

    // Lazy require: only loaded after every gate above has passed.
    const PiNetwork = require('pi-backend').default;
    const pi = new PiNetwork(String(process.env.PI_API_KEY).trim(), String(process.env.PI_APP_WALLET_SEED).trim());

    if (!paymentId) {
      paymentId = await pi.createPayment({
        amount: REWARD_AMOUNT,
        memo: 'مكافأة اختبار A2U — الرفاعي ماركت (Testnet)',
        metadata: { purpose: 'a2u-test-reward', app: 'al-rifai-market' },
        uid: user.uid
      });
      await store.setJSON(claimKey, {
        status: 'pending',
        username: user.username || null,
        paymentId,
        claimedAt: new Date().toISOString()
      });
    }

    if (!txid) {
      txid = await pi.submitPayment(paymentId);
      await store.setJSON(claimKey, {
        status: 'pending',
        username: user.username || null,
        paymentId,
        txid,
        claimedAt: new Date().toISOString()
      });
    }

    await pi.completePayment(paymentId, txid);
    await store.setJSON(claimKey, {
      status: 'completed',
      username: user.username || null,
      paymentId,
      txid,
      amount: REWARD_AMOUNT,
      completedAt: new Date().toISOString()
    });

    return reply(200, {
      ok: true,
      amount: REWARD_AMOUNT,
      network: 'Pi Testnet',
      paymentId,
      txid
    });
  } catch (error) {
    // Keep whatever progress was recorded (paymentId/txid) so the next
    // attempt resumes this payment instead of paying twice. If nothing
    // was created yet, clear the reservation so the tester can retry.
    const piStatus = error.response?.status;
    const piBody = error.response?.data;
    try {
      if (paymentId && !txid && (piStatus === 400 || piStatus === 404)) {
        // Stale payment from an earlier attempt (e.g. created under a
        // wrong API key): drop it so the next attempt starts fresh.
        await store.delete(claimKey);
      } else if (paymentId) {
        await store.setJSON(claimKey, {
          status: 'pending',
          username: user.username || null,
          paymentId,
          txid,
          claimedAt: new Date().toISOString()
        });
      } else {
        await store.delete(claimKey);
      }
    } catch {
      // Best effort only; the error reply below still goes out.
    }
    console.error('A2U test reward failed:', error.message, piStatus || '', JSON.stringify(piBody || {}).slice(0, 500));
    return reply(502, {
      error: 'a2u_payment_failed',
      message: 'تعذر إرسال مكافأة A2U الاختبارية. حاول مرة أخرى.'
    });
  }
};
