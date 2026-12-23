import { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, Terminal } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { profile } from '../data/portfolio';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const DIRECT_CALENDAR_API_URL = `https://alfa-leetcode-api.onrender.com/${profile.leetcodeUsername}/calendar`;
const CALENDAR_CACHE_KEY = `simran-portfolio:leetcode-calendar:${profile.leetcodeUsername}:v1`;
const CALENDAR_REFRESH_INTERVAL = 30 * 60 * 1000;
const SYNC_LABELS = {
  loading: 'Connecting to LeetCode',
  refreshing: 'Refreshing activity',
  synced: 'Activity synced',
  'synced-uncached': 'Activity synced · cache unavailable',
  stale: 'Showing saved activity · refresh unavailable',
  unavailable: 'Live activity unavailable',
};

function getCalendarApiUrl() {
  const isLocalHost =
    typeof window !== 'undefined' &&
    ['localhost', '127.0.0.1'].includes(window.location.hostname);
  return import.meta.env.DEV || isLocalHost
    ? DIRECT_CALENDAR_API_URL
    : '/api/leetcode-calendar';
}

function parseSubmissionCalendar(payload) {
  const calendar =
    typeof payload?.submissionCalendar === 'string'
      ? JSON.parse(payload.submissionCalendar)
      : payload?.submissionCalendar;

  if (
    !calendar ||
    typeof calendar !== 'object' ||
    Array.isArray(calendar) ||
    Object.keys(calendar).length === 0 ||
    Object.entries(calendar).some(
      ([timestamp, count]) =>
        !Number.isFinite(Number(timestamp)) ||
        !Number.isFinite(Number(count)) ||
        Number(count) < 0
    )
  ) {
    throw new Error('Invalid LeetCode submission calendar');
  }

  return calendar;
}

function LeetCodeLogo() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M16.102 17.93l-2.697 2.607c-.466.467-1.111.662-1.823.662s-1.357-.195-1.824-.662l-4.332-4.363c-.467-.467-.702-1.15-.702-1.863s.235-1.357.702-1.824l4.319-4.38c.467-.467 1.125-.645 1.837-.645s1.357.195 1.823.662l2.697 2.606c.514.515 1.365.497 1.9-.038.535-.536.553-1.387.039-1.901l-2.609-2.636a5.055 5.055 0 0 0-2.445-1.337l2.467-2.503c.516-.514.498-1.366-.037-1.901-.535-.535-1.387-.552-1.902-.038l-10.1 10.101c-.981.982-1.494 2.337-1.494 3.835 0 1.498.513 2.895 1.494 3.875l4.347 4.361c.981.979 2.337 1.452 3.834 1.452s2.853-.512 3.835-1.494l2.609-2.637c.514-.514.496-1.365-.039-1.9s-1.386-.553-1.899-.039z"
        fill="currentColor"
      />
      <path
        d="M20.811 13.01H10.666c-.702 0-1.27.604-1.27 1.346s.568 1.346 1.27 1.346h10.145c.701 0 1.27-.604 1.27-1.346s-.569-1.346-1.27-1.346z"
        fill="#6ee7b7"
      />
    </svg>
  );
}

function buildCalendarWeeks(rawCalendar) {
  if (!rawCalendar || typeof rawCalendar !== 'object') return null;

  const dayCounts = new Map();
  Object.entries(rawCalendar).forEach(([ts, count]) => {
    const date = new Date(Number(ts) * 1000);
    const key = date.toISOString().slice(0, 10);
    dayCounts.set(key, (dayCounts.get(key) || 0) + Number(count));
  });

  const today = new Date();
  const start = new Date(today);
  start.setDate(today.getDate() - 364);
  start.setDate(start.getDate() - start.getDay());

  const weeks = [];
  const monthLabels = [];
  let lastMonth = -1;
  const cursor = new Date(start);

  for (let w = 0; w < 53; w++) {
    const week = [];
    for (let d = 0; d < 7; d++) {
      const key = cursor.toISOString().slice(0, 10);
      const count = dayCounts.get(key) || 0;
      const inRange = cursor <= today;
      if (d === 0 && cursor.getMonth() !== lastMonth && inRange) {
        lastMonth = cursor.getMonth();
        monthLabels.push({ weekIndex: w, label: MONTHS[lastMonth] });
      }
      week.push({ key, count, inRange });
      cursor.setDate(cursor.getDate() + 1);
    }
    weeks.push(week);
  }

  return { weeks, monthLabels };
}

function getLevel(count) {
  if (count <= 0) return 0;
  if (count === 1) return 1;
  if (count <= 3) return 2;
  if (count <= 6) return 3;
  return 4;
}

export default function CodingProfiles() {
  const [calendarMap, setCalendarMap] = useState(null);
  const [status, setStatus] = useState('loading');
  const [syncState, setSyncState] = useState('loading');
  const [lastSynced, setLastSynced] = useState(null);
  const [tooltip, setTooltip] = useState(null);

  useEffect(() => {
    let active = true;
    let hasCalendar = false;
    let calendarSnapshot = null;
    let isFetching = false;
    let lastAttemptAt = 0;
    let controller = null;

    try {
      const saved = window.localStorage.getItem(CALENDAR_CACHE_KEY);
      if (saved) {
        const cached = JSON.parse(saved);
        const parsed = parseSubmissionCalendar({
          submissionCalendar: cached.submissionCalendar,
        });
        const syncedAt = Number(cached.syncedAt);
        if (!Number.isFinite(syncedAt) || syncedAt <= 0) {
          throw new Error('Invalid cached LeetCode sync time');
        }

        hasCalendar = true;
        calendarSnapshot = JSON.stringify(parsed);
        setCalendarMap(parsed);
        setLastSynced(syncedAt);
        setStatus('ready');
      }
    } catch (error) {
      console.warn('Unable to read the saved LeetCode calendar.', error);
    }

    async function refreshCalendar() {
      if (!active || isFetching) return;

      isFetching = true;
      lastAttemptAt = Date.now();
      controller = new AbortController();
      setSyncState(hasCalendar ? 'refreshing' : 'loading');

      try {
        const res = await fetch(getCalendarApiUrl(), { signal: controller.signal });
        if (!res.ok) throw new Error('API unavailable');
        const data = await res.json();
        const parsed = parseSubmissionCalendar(data);
        const syncedAt = Number.isFinite(Number(data?.syncedAt))
          ? Number(data.syncedAt)
          : Date.now();
        const nextSnapshot = JSON.stringify(parsed);

        if (active) {
          hasCalendar = true;
          if (nextSnapshot !== calendarSnapshot) {
            calendarSnapshot = nextSnapshot;
            setCalendarMap(parsed);
          }
          setLastSynced(syncedAt);
          setStatus('ready');

          try {
            window.localStorage.setItem(
              CALENDAR_CACHE_KEY,
              JSON.stringify({ submissionCalendar: parsed, syncedAt })
            );
            setSyncState('synced');
          } catch (error) {
            console.warn('Unable to save the LeetCode calendar cache.', error);
            setSyncState('synced-uncached');
          }
        }
      } catch (error) {
        if (error.name === 'AbortError') return;
        if (active) {
          if (!hasCalendar) setStatus('screenshot');
          setSyncState(hasCalendar ? 'stale' : 'unavailable');
        }
      } finally {
        isFetching = false;
      }
    }

    void refreshCalendar();
    const intervalId = window.setInterval(() => {
      if (document.visibilityState === 'visible') void refreshCalendar();
    }, CALENDAR_REFRESH_INTERVAL);
    const onVisibilityChange = () => {
      if (
        document.visibilityState === 'visible' &&
        Date.now() - lastAttemptAt >= CALENDAR_REFRESH_INTERVAL
      ) {
        void refreshCalendar();
      }
    };

    document.addEventListener('visibilitychange', onVisibilityChange);
    return () => {
      active = false;
      window.clearInterval(intervalId);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      controller?.abort();
    };
  }, []);

  const calendar = useMemo(() => buildCalendarWeeks(calendarMap), [calendarMap]);
  const monthStartWeeks = new Set(calendar?.monthLabels.map(({ weekIndex }) => weekIndex) ?? []);
  const activity = useMemo(() => {
    if (!calendar) return null;

    return calendar.weeks.flat().reduce(
      (summary, day) => {
        if (day.inRange) {
          summary.submissions += day.count;
          if (day.count > 0) summary.activeDays += 1;
        }
        return summary;
      },
      { submissions: 0, activeDays: 0 }
    );
  }, [calendar]);

  return (
    <section className="section-wrap section" id="coding">
      <SectionHeading
        title="Leetcode Progress"
        description="Regular practice in data structures, algorithms, and complexity analysis on LeetCode."
      />

      <motion.div
        className="leetcode-card glass-panel"
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.45 }}
      >
        <div className="leetcode-header">
          <div className="leetcode-identity">
            <div className="coding-card-icon">
              <LeetCodeLogo />
            </div>
            <div>
              <span className="panel-label">LEETCODE SUBMISSION ACTIVITY</span>
              <h3>@{profile.leetcodeUsername}</h3>
            </div>
          </div>

          <div className="leetcode-header-meta">
            <div className="leetcode-overview">
              {activity && status === 'ready' && (
                <div className="leetcode-stats" aria-label="Activity totals shown in the calendar">
                  <span><strong>{activity.submissions.toLocaleString()}</strong> submissions</span>
                  <span><strong>{activity.activeDays}</strong> active days</span>
                </div>
              )}
              <div className={`leetcode-sync ${syncState}`} role="status" aria-live="polite">
                <span className="leetcode-sync-dot" />
                <span>{SYNC_LABELS[syncState]}</span>
                {lastSynced && (
                  <time dateTime={new Date(lastSynced).toISOString()}>
                    Last synced {new Date(lastSynced).toLocaleString(undefined, {
                      month: 'short',
                      day: 'numeric',
                      hour: 'numeric',
                      minute: '2-digit',
                    })}
                  </time>
                )}
              </div>
            </div>
            <motion.a
              className="leetcode-profile-link"
              href={profile.leetcode}
              target="_blank"
              rel="noreferrer"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
            >
              <Terminal size={15} /> Profile <ArrowUpRight size={15} />
            </motion.a>
          </div>
        </div>

        <div className="leetcode-body">
          {status === 'ready' && calendar ? (
            <div className="lc-calendar-wrap">
              <div className="lc-calendar-caption">
                <span>Daily submissions</span>
                <span>Past year · updates every 30 min</span>
              </div>
              <div className="lc-calendar-board">
                <div className="lc-weekday-labels" aria-hidden="true">
                  {['Sun', '', 'Tue', '', 'Thu', '', 'Sat'].map((day, index) => (
                    <span key={index}>{day}</span>
                  ))}
                </div>
                <div className="lc-calendar-scroll">
                  <div className="lc-months">
                    {calendar.monthLabels.map((m, monthIndex) => (
                      <span
                        key={`${m.label}-${m.weekIndex}`}
                        style={{
                          gridColumnStart: m.weekIndex + 1,
                          marginLeft: `${monthIndex * 8}px`,
                        }}
                      >
                        {m.label}
                      </span>
                    ))}
                  </div>
                  <motion.div
                    className="lc-heatmap"
                    role="grid"
                    aria-label="LeetCode submission calendar"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.25 }}
                    variants={{
                      hidden: {},
                      visible: { transition: { staggerChildren: 0.004 } },
                    }}
                  >
                    {calendar.weeks.map((week, wIdx) => (
                      <motion.div
                      className={`lc-week${monthStartWeeks.has(wIdx) && wIdx > 0 ? ' lc-week-month-start' : ''}`}
                        key={wIdx}
                        role="row"
                        variants={{
                          hidden: {},
                          visible: { transition: { staggerChildren: 0.012 } },
                        }}
                      >
                        {week.map((day) => (
                          <motion.span
                            key={day.key}
                            role="gridcell"
                            className={`lc-cell ${day.inRange ? `level-${getLevel(day.count)}` : 'out'}`}
                            aria-label={day.inRange ? `${day.key}: ${day.count} submissions` : undefined}
                            onMouseEnter={(event) => {
                              if (!day.inRange) return;
                              const rect = event.currentTarget.getBoundingClientRect();
                              setTooltip({
                                date: day.key,
                                count: day.count,
                                left: Math.max(100, Math.min(rect.left + rect.width / 2, window.innerWidth - 100)),
                                top: Math.max(rect.top, 82),
                              });
                            }}
                            onMouseLeave={() => setTooltip(null)}
                            whileHover={day.inRange ? { scale: 1.28, zIndex: 4 } : undefined}
                            variants={{
                              hidden: { opacity: 0, scale: 0.65 },
                              visible: {
                                opacity: day.inRange ? 1 : 0.18,
                                scale: 1,
                                transition: { duration: 0.2, ease: 'easeOut' },
                              },
                            }}
                          />
                        ))}
                      </motion.div>
                    ))}
                  </motion.div>
                </div>
              </div>
              <div className="activity-legend">
                <span>Less</span>
                {[0, 1, 2, 3, 4].map((x) => (
                  <i key={x} className={`level-${x}`} />
                ))}
                <span>More</span>
              </div>
            </div>
          ) : (
            <motion.div
              className="lc-screenshot-frame"
              initial={{ opacity: 0.85 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4 }}
            >
              <img
                src="/leetcode-calendar.png"
                alt={`LeetCode submission calendar for @${profile.leetcodeUsername}`}
                className="lc-screenshot-img"
                loading="lazy"
              />
              <div className="lc-screenshot-footer">
                <span>Submission calendar · @{profile.leetcodeUsername}</span>
                <div className="activity-legend">
                  <span>Less</span>
                  {[0, 1, 2, 3, 4].map((x) => (
                    <i key={x} className={`level-${x}`} />
                  ))}
                  <span>More</span>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </motion.div>
      {tooltip && createPortal(
        <div
          className="lc-tooltip"
          role="tooltip"
          style={{ left: tooltip.left, top: tooltip.top }}
        >
          <span>{tooltip.date}</span>
          <strong>{tooltip.count} {tooltip.count === 1 ? 'submission' : 'submissions'}</strong>
        </div>,
        document.body
      )}
    </section>
  );
}
