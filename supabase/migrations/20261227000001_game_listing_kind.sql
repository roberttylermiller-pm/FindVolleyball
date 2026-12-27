-- Spectator games (pro and college matches people can go and watch).
-- A game is a single dated event: start_date = end_date = match day,
-- and days_times holds that weekday plus the start time, so the Day
-- filter works on it unchanged. Past games drop off the map through the
-- end_date filter, and the decay job ignores them (it only looks at
-- 'recurring' and 'league').
alter table public.listings drop constraint listings_listing_kind_check;

alter table public.listings
  add constraint listings_listing_kind_check
    check (listing_kind in ('recurring', 'tournament', 'league', 'game'));

alter table public.listings
  add constraint game_date_required
    check (listing_kind <> 'game' or (start_date is not null and end_date is not distinct from start_date));
