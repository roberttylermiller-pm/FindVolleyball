import { supabase } from '../supabase/client';
import type { Listing } from '../../types/listing';

// RLS already restricts anon reads to approved listings — the explicit
// filter here is just to make that intent clear at the call site.
//
// Also excludes games and tournaments whose end_date has already passed (ROB-113)
// — unlike a recurring meetup, which just fades via the decay flag once
// it goes quiet, a finished tournament has zero ongoing relevance to
// someone browsing the map. Its permalink page stays reachable directly
// (courts/[slug].astro has no such filter) for SEO/historical reference.
export async function fetchApprovedListings(): Promise<Listing[]> {
  // end_date is a venue-local date, but this clock is UTC, which is
  // already "tomorrow" during a US evening. Lag 12 hours so tonight's
  // match stays on the map until it has finished.
  const today = new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString().slice(0, 10);
  // Supabase returns at most 1,000 rows per request, so page through
  // them: without this, listings past the cap silently never appear.
  const PAGE_SIZE = 1000;
  const listings: Listing[] = [];
  for (let from = 0; ; from += PAGE_SIZE) {
    const { data, error } = await supabase
      .from('listings')
      .select('*')
      .eq('status', 'approved')
      .or(`end_date.is.null,end_date.gte.${today}`)
      .order('id')
      .range(from, from + PAGE_SIZE - 1);

    if (error) {
      throw new Error(`Failed to fetch approved listings: ${error.message}`);
    }

    listings.push(...((data ?? []) as Listing[]));
    if (!data || data.length < PAGE_SIZE) return listings;
  }
}
