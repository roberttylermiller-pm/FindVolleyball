import type { CostType, DayOfWeek, DayTime, ListingKind, ListingType } from '../../types/listing';
import { leagueOf, type League } from './teamLogos';

export type GameLevel = 'pro' | 'college';

// An empty set means "nothing picked", which shows everything.
export interface ListingFilters {
  types: Set<ListingType>;
  costs: Set<CostType>;
  days: Set<DayOfWeek>;
  kinds: Set<ListingKind>;
  // These two only narrow games.
  levels: Set<GameLevel>;
  leagues: Set<League>;
}

export const LISTING_FILTERS_EVENT = 'listing-filters-change';

export function defaultListingFilters(): ListingFilters {
  return {
    types: new Set(),
    costs: new Set(),
    days: new Set(),
    kinds: new Set(),
    levels: new Set(),
    leagues: new Set(),
  };
}

const allows = <T>(picked: Set<T>, value: T) => picked.size === 0 || picked.has(value);

export function listingMatchesFilters(
  listing: {
    name: string | null;
    type: ListingType;
    cost: CostType | null;
    days_times: DayTime[];
    listing_kind: ListingKind;
  },
  filters: ListingFilters,
): boolean {
  if (!allows(filters.types, listing.type) || !allows(filters.kinds, listing.listing_kind)) return false;

  const isGame = listing.listing_kind === 'game';

  // Unknown cost is treated as Free (ROB-87), because most such listings are
  // free community sessions. That guess doesn't hold for matches, so a match
  // with unknown cost is neither.
  if (filters.costs.size > 0) {
    const cost = listing.cost ?? (isGame ? null : 'free');
    if (!cost || !filters.costs.has(cost)) return false;
  }

  // A listing with no schedule entered at all isn't "wrong" for any day
  // filter - only hide it if it HAS days and none of them are picked.
  if (listing.days_times.length > 0 && !listing.days_times.some((dayTime) => allows(filters.days, dayTime.day))) {
    return false;
  }

  if (!isGame) return true;
  const league = leagueOf(listing.name);
  if (!allows(filters.levels, league ? 'pro' : 'college')) return false;
  return !league || allows(filters.leagues, league);
}
