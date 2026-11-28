'use strict';

// Upstash Redis REST client — no SDK, pure fetch
// Docs: https://upstash.com/docs/redis/features/restapi

const REDIS_URL   = process.env.UPSTASH_REDIS_REST_URL   || '';
const REDIS_TOKEN = process.env.UPSTASH_REDIS_REST_TOKEN || '';

if (!REDIS_URL || !REDIS_TOKEN) {
  console.warn('[Redis] ⚠️  UPSTASH_REDIS_REST_URL / TOKEN not set — session tracking disabled');
}

async function redisCmd(...args) {
  if (!REDIS_URL) return null;
  try {
    const res = await fetch(`${REDIS_URL}/${args.map(encodeURIComponent).join('/')}`, {
      method:  'GET',
      headers: { Authorization: `Bearer ${REDIS_TOKEN}` },
    });
    const json = await res.json();
    return json.result ?? null;
  } catch (err) {
    console.error('[Redis]', err.message);
    return null;
  }
}

const SESSION_TTL = 60 * 60 * 24; // 24 hours

/**
 * Store a new session.
 * uid  → jid  (look up owner when image arrives)
 * jid  → uid  (look up active link for a user)
 */
async function saveSession(uid, jid) {
  await redisCmd('SET', `sess:${uid}`,  jid,  'EX', SESSION_TTL);
  await redisCmd('SET', `user:${jid}`,  uid,  'EX', SESSION_TTL);
}

/** Returns the jid that created this session, or null. */
async function getSessionOwner(uid) {
  return redisCmd('GET', `sess:${uid}`);
}

/** Returns the active session uid for a jid, or null. */
async function getActiveSession(jid) {
  return redisCmd('GET', `user:${jid}`);
}

/** Delete both keys (e.g. after session expires manually). */
async function deleteSession(uid, jid) {
  await redisCmd('DEL', `sess:${uid}`);
  if (jid) await redisCmd('DEL', `user:${jid}`);
}

module.exports = { saveSession, getSessionOwner, getActiveSession, deleteSession };
