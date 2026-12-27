import { formatDateRange } from './formatDateRange';
import { formatDayTime } from './formatDayTime';
import type { DayOfWeek, Listing } from '../../types/listing';

const DAYS: DayOfWeek[] = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];

// Weekday of a "YYYY-MM-DD" date, built from its parts so the viewer's
// timezone cannot shift it (see formatDateRange.ts).
export function dayOfDate(date: string): DayOfWeek {
  const [year, month, day] = date.split('-').map(Number);
  return DAYS[new Date(year, month - 1, day).getDay()];
}

function formatTime(time: string): string {
  const [hour, minute] = time.split(':').map(Number);
  return `${hour % 12 || 12}:${String(minute).padStart(2, '0')} ${hour >= 12 ? 'PM' : 'AM'}`;
}

// The one "when" string shared by the popup, list card and listing page.
// Returns '' when a listing has no schedule at all.
export function formatSchedule(
  listing: Pick<Listing, 'listing_kind' | 'start_date' | 'end_date' | 'days_times'>,
): string {
  const { listing_kind, start_date, end_date, days_times } = listing;

  if (listing_kind === 'game' && start_date) {
    const [year, month, day] = start_date.split('-').map(Number);
    const date = new Date(year, month - 1, day).toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
    const time = days_times[0]?.start_time;
    return time ? `${date} · ${formatTime(time)}` : date;
  }

  if (start_date && (end_date || days_times.length === 0)) return formatDateRange(start_date, end_date);
  return days_times.map(formatDayTime).join(', ');
}
