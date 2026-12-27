import type { CostType, DayOfWeek, DayTime, ListingKind, ListingType } from '../../types/listing';
import { leagueOf, type League } from './teamLogos';

// Looking for somewhere to play, or for a match to watch. The two never mix.
export type Mode = 'play' | 'watch';
export type GameLevel = 'pro' | 'college';
export type DateWindow = 'week' | 'month' | 'all';

// An empty set means "nothing picked", which shows everything.
export interface ListingFilters {
  mode: Mode;
  // Play
  types: Set<ListingType>;
  costs: Set<CostType>;
  days: Set<DayOfWeek>;
  kinds: Set<ListingKind>;
  // Watch
  levels: Set<GameLevel>;
  leagues: Set<League>;
  when: DateWindow;
}

export const LISTING_FILTERS_EVENT = 'listing-filters-change';

// Remembered for the visit, so coming back from a match page stays on Watch.
export const MODE_STORAGE_KEY = 'fv-mode';

export function readStoredMode(): Mode {
  return sessionStorage.getItem(MODE_STORAGE_KEY) === 'watch' ? 'watch' : 'play';
}

export function defaultListingFilters(): ListingFilters {
  return {
    mode: readStoredMode(),
    types: new Set(),
    costs: new Set(),
    days: new Set(),
    kinds: new Set(),
    levels: new Set(),
    leagues: new Set(),
    when: 'all',
  };
}

const allows = <T>(picked: Set<T>, value: T) => picked.size === 0 || picked.has(value);

const WINDOW_DAYS = { week: 7, month: 30 };

// The last date inside the window, counting today, as YYYY-MM-DD.
function lastDate(when: 'week' | 'month'): string {
  const date = new Date();
  date.setDate(date.getDate() + WINDOW_DAYS[when] - 1);
  const pad = (part: number) => String(part).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

export function listingMatchesFilters(
  listing: {
    name: string | null;
    type: ListingType;
    cost: CostType | null;
    days_times: DayTime[];
    listing_kind: ListingKind;
    start_date: string | null;
  },
  filters: ListingFilters,
): boolean {
  const isGame = listing.listing_kind === 'game';
  if (isGame !== (filters.mode === 'watch')) return false;

  if (isGame) {
    if (filters.when !== 'all' && listing.start_date && listing.start_date > lastDate(filters.when)) return false;
    const league = leagueOf(listing.name);
    if (!allows(filters.levels, league ? 'pro' : 'college')) return false;
    return !league || allows(filters.leagues, league);
  }

  // Unknown cost is treated as Free (ROB-87), because most such listings are
  // free community sessions. Leagues are the exception: they charge unless
  // they say otherwise.
  if (!allows(filters.types, listing.type) || !allows(filters.kinds, listing.listing_kind)) return false;
  if (!allows(filters.costs, listing.cost ?? (listing.listing_kind === 'league' ? 'paid' : 'free'))) return false;

  // A listing with no schedule entered at all isn't "wrong" for any day
  // filter - only hide it if it HAS days and none of them are picked.
  return listing.days_times.length === 0 || listing.days_times.some((dayTime) => allows(filters.days, dayTime.day));
}
