import type { APIRoute } from 'astro';
import { requireAdmin } from '../../../lib/auth/requireAdmin';
import { supabaseAdmin } from '../../../lib/supabase/server';
import { fetchAllRows } from '../../../lib/supabase/fetchAllRows';

export const prerender = false;

// Full listing set for the admin dashboard's management table — unlike
// the public browse map, this isn't scoped to status='approved'.
export const GET: APIRoute = async ({ request, url }) => {
  const auth = await requireAdmin(request);
  if (auth instanceof Response) return auth;

  const status = url.searchParams.get('status');

  let listings;
  let votes;
  try {
    listings = await fetchAllRows((from, to) => {
      const query = supabaseAdmin
        .from('listings')
        .select('*')
        .order('created_at', { ascending: false })
        .order('id')
        .range(from, to);
      return status ? query.eq('status', status) : query;
    });
    // All votes rather than .in(ids): a thousand ids overflows the URL.
    votes = await fetchAllRows((from, to) =>
      supabaseAdmin.from('votes').select('listing_id, vote_type').order('id').range(from, to),
    );
  } catch (error) {
    return new Response(JSON.stringify({ error: (error as Error).message }), { status: 500 });
  }

  const voteCounts = new Map<string, { upvotes: number; downvotes: number }>();
  for (const vote of votes) {
    const counts = voteCounts.get(vote.listing_id) ?? { upvotes: 0, downvotes: 0 };
    if (vote.vote_type === 'up') counts.upvotes += 1;
    if (vote.vote_type === 'down') counts.downvotes += 1;
    voteCounts.set(vote.listing_id, counts);
  }

  const withVotes = listings.map((listing) => ({
    ...listing,
    upvotes: voteCounts.get(listing.id)?.upvotes ?? 0,
    downvotes: voteCounts.get(listing.id)?.downvotes ?? 0,
  }));

  return new Response(JSON.stringify({ listings: withVotes }), {
    headers: { 'content-type': 'application/json' },
  });
};
