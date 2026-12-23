import { profile } from '../src/data/portfolio.js';

const UPSTREAM_URL = `https://alfa-leetcode-api.onrender.com/${encodeURIComponent(profile.leetcodeUsername)}/calendar`;
const CACHE_CONTROL = 'public, s-maxage=1800, stale-while-revalidate=3600';

function parseSubmissionCalendar(payload) {
  const calendar =
    typeof payload?.submissionCalendar === 'string'
      ? JSON.parse(payload.submissionCalendar)
      : payload?.submissionCalendar;

  if (
    !calendar ||
    typeof calendar !== 'object' ||
    Array.isArray(calendar) ||
    Object.keys(calendar).length === 0
  ) {
    throw new Error('The calendar source returned an invalid response.');
  }

  return calendar;
}

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    res.setHeader('Cache-Control', 'no-store');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 10000);

  try {
    const upstream = await fetch(UPSTREAM_URL, {
      headers: { Accept: 'application/json' },
      signal: controller.signal,
    });

    if (!upstream.ok) {
      throw new Error(`The calendar source returned HTTP ${upstream.status}.`);
    }

    const payload = await upstream.json();
    const submissionCalendar = parseSubmissionCalendar(payload);

    res.setHeader('Cache-Control', CACHE_CONTROL);
    return res.status(200).json({
      submissionCalendar,
      syncedAt: Date.now(),
    });
  } catch (error) {
    console.error('Unable to retrieve the LeetCode calendar.', error);
    res.setHeader('Cache-Control', 'no-store');
    return res.status(502).json({ error: 'LeetCode activity is temporarily unavailable.' });
  } finally {
    clearTimeout(timeoutId);
  }
}
