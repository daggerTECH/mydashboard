/**
 * channelMapping.js
 *
 * Turns a WooCommerce order's raw Order Attribution meta fields into one
 * human-readable "Channel" — the single editable place the brief asked for.
 * Adjust the rules below as real data comes in; nothing else in the app
 * hard-codes channel logic.
 *
 * Input shape (see aggregations.js::extractAttribution):
 *   { sourceType, source, medium, campaign, term, content, referrer, deviceType }
 * All fields are lowercased strings, '' when WooCommerce didn't record them
 * (orders placed before Order Attribution was enabled, WC < 8.5, or blocked
 * by the visitor's cookie settings).
 */

const AI_ASSISTANT_HINTS = ['chatgpt', 'perplexity', 'gemini', 'copilot', 'claude.ai'];
// Kept separate from the generic social lists below — broken out into their
// own Channel on request, since the business tracks/expects meaningful
// traffic from each specifically (Amazon referrals, a dedicated X campaign).
const AMAZON_HINTS = ['amazon'];
// Exact-match source values (never a loose substring — the single letter
// "x" would otherwise match almost any domain name that happens to contain
// the letter x, e.g. "example.com"). Referrer domains are checked as
// substrings separately below, since a referrer is always a full URL.
const X_EXACT_SOURCES = ['x', 'x.com', 'twitter'];
const X_REFERRER_HINTS = ['twitter.com', 'x.com', 't.co/'];

const PAID_SOCIAL_SOURCES = ['facebook', 'instagram', 'tiktok', 'linkedin', 'pinterest', 'snapchat'];
const PAID_MEDIUMS = ['cpc', 'ppc', 'paid', 'paid-social', 'display', 'cpm'];
const SOCIAL_SOURCES = [...PAID_SOCIAL_SOURCES, 'reddit', 'youtube'];

function includesAny(haystack, needles) {
  return needles.some((n) => haystack.includes(n));
}

/**
 * @param {object} a - lowercased attribution fields for one order
 * @returns {string} one of the Channel names below
 */
export function classifyChannel(a) {
  const sourceType = a.sourceType || '';
  const source = a.source || '';
  const medium = a.medium || '';
  const referrer = a.referrer || '';

  // AI assistants first — these often arrive as "referral" or "organic" and
  // would otherwise get mis-bucketed before the more specific rules below.
  if (includesAny(source, AI_ASSISTANT_HINTS) || includesAny(referrer, AI_ASSISTANT_HINTS)) {
    return 'AI Assistants';
  }

  // Amazon — a customer arriving via a link on an Amazon listing/storefront,
  // or an explicit utm_source=amazon tag.
  if (includesAny(source, AMAZON_HINTS) || includesAny(referrer, AMAZON_HINTS)) {
    return 'Amazon';
  }

  // X (formerly Twitter) — kept as its own Channel rather than folded into
  // Paid/Organic Social, per the business's own UTM tagging for it.
  if (X_EXACT_SOURCES.includes(source) || includesAny(referrer, X_REFERRER_HINTS)) {
    return 'X';
  }

  if (source.includes('google') && PAID_MEDIUMS.includes(medium)) return 'Google Ads';
  if (sourceType === 'organic' && source.includes('google')) return 'Google Organic';
  if (sourceType === 'organic') return 'Other Organic Search';

  if (includesAny(source, PAID_SOCIAL_SOURCES) && PAID_MEDIUMS.includes(medium)) return 'Paid Social';
  if (includesAny(source, SOCIAL_SOURCES)) return 'Organic Social';

  if (medium === 'email') return 'Email';

  if (sourceType === 'referral') return 'Referral';
  if (sourceType === 'typein') return 'Direct';
  if (sourceType === 'admin') return 'Admin / Manual';
  if (sourceType === 'mobile_app') return 'Mobile App';

  return 'Unknown';
}

/** Fixed display order for channel breakdowns, independent of data order. */
export const CHANNEL_ORDER = [
  'Google Ads', 'Google Organic', 'Other Organic Search', 'Paid Social',
  'Organic Social', 'X', 'Amazon', 'Email', 'AI Assistants', 'Referral',
  'Direct', 'Mobile App', 'Admin / Manual', 'Unknown',
];
