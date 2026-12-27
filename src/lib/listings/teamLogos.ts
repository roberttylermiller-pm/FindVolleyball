// Team artwork for pro matches, served from lovb.com and mlvb.com (not
// copied into this repo). The logos are the leagues' trademarks. College
// matches and the All-Star match have none and keep the text layout.
const BASE = 'https://www.lovb.com/api/media/file/';

export type League = 'lovb' | 'mlv';

interface Team {
  league: League;
  short: string;
  mark: string;
  // Only LOVB publishes wordmarks.
  wordmark: string | null;
}

const team = (short: string, mark: string, wordmark: string): Team => ({
  league: 'lovb',
  short,
  mark: `${BASE}${mark}?prefix=media`,
  wordmark: `${BASE}${wordmark}?prefix=media`,
});

// MLV logos are imgproxy URLs: a signature, then the base64 source path.
const mlv = (short: string, signature: string, file: string): Team => ({
  league: 'mlv',
  short,
  mark: `https://mlvb.com/imgproxy/${signature}/rs:fit:768:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL3Byb3ZvbGxleWJhbGwtcHJvZC91cGxvYWQvMjAyNi8x${file}.png`,
  wordmark: null,
});

// Keys are the team names exactly as they appear in a match's name.
const TEAMS: Record<string, Team> = {
  'LOVB Atlanta': team('Atlanta', 'team-atlanta.svg', 'team-atlanta-wide.svg'),
  'LOVB Austin': team('Austin', 'team-austin.svg', 'team-austin-wide.svg'),
  'LOVB Houston': team('Houston', 'team-houston.svg', 'team-houston-wide.svg'),
  'LOVB Madison': team('Madison', 'team-madison-1.svg', 'team-madison-wide-1.svg'),
  'LOVB Miami': team('Miami', 'MIA%20glyph%20black.svg', 'miami_nav_text_white-currentcolor.svg'),
  'LOVB Minnesota': team('Minnesota', 'MN%20GlyphcurrentColor.svg', 'minnesota-wide-currentcolor.svg'),
  'LOVB Nebraska': team('Nebraska', 'team-nebraska-1.svg', 'team-nebraska-wide-1.svg'),
  'LOVB Salt Lake': team('Salt Lake', 'team-salt-lake-1.svg', 'team-salt-lake-wide-1.svg'),
  'Los Angeles Orbit': team('LA Orbit', 'team-los-angeles.svg', 'la-orbit-text-logo-cropped.png'),
  'San Francisco Signal': team('SF Signal', 'allpro-mark-san-francisco-currentcolor.svg', 'san-francisco-corrected.svg'),
  'Atlanta Vibe': mlv('Vibe', '3dwole_i2iHC97iyOJ6uUiO4t4E59u3UYojeKwmRAdo', 'MC8zMC9mZGM0YmMzOS0xMjM4LTRhYmMtYTZjMC0xZDFkZWQyOTNkNTAucG5n'),
  'Columbus Fury': mlv('Fury', 'XgCduvJs3GHF3oZImCEx-1aSwSmoZvivSiN-yG1c70s', 'MC8zMC81ODdkYTRhZS02NjcwLTQxMzgtYTU0MC0xYjYwYTE1Y2QwZmIucG5n'),
  'DC Flight': mlv('Flight', 'ZAbjRp9re5Hmdaxap1SHObPzbuq5gvb575v7s8nOt7g', 'MC8zMC9lMWMxMmMwZC0xNzZhLTRkYWItYWRmNC0xZjZkN2NhMjhhNzMucG5n'),
  'Dallas Pulse': mlv('Pulse', '8GLYBZsotymPgpgHNkERiSvfCo7xTL1aVDvGC-QtfTw', 'MC8zMC9kN2I0ZmVmMy1mOTQxLTRjMWMtYTY3YS02Y2QyYmU2Y2U4MGEucG5n'),
  'Grand Rapids Rise': mlv('Rise', 'hiyErI24vsIg5kcawCw7mdAcrH9jouU2DiTNIcE9090', 'MC8zMC83Mjg4YzgwZi01ZmRjLTQyM2UtYWM5My01ODFmNmY1ZTMyNDgucG5n'),
  'Indy Ignite': mlv('Ignite', 'DyxNVrZi0ISmE7w7p6jkkjNfH03Oc3z82g2HrT1AEWo', 'MC8zMC81ZDdlMTY2MC1jMGU0LTQ4OWMtYjdiYi04ZDEzNzUzODc5MjEucG5n'),
  'Los Angeles Thunder': mlv('LA Thunder', 'gpyWK7ZIA8kv9DDJACFcm3M61qf575zGJhn0wHyTbSc', 'MS8yMy8xNzJjYTg0Mi0yYTRjLTRjMTAtYjczMi02ODM0NjgxYjkzZmYucG5n'),
  'Minnesota Forge': mlv('Forge', 'T5UJ8s4GNxGA9oJShponOOSDHj7vQWAWT4GdbhMUKD8', 'MC8zMC9mMDAzMWNlZS0zYjVjLTQwNTItYTRhNS02NmU5M2IyMTQwNjYucG5n'),
  'NorCal Rumble': mlv('Rumble', 'bJHHMMTeYSXoJPNQCD6JL7o3pxcu8UI_WUNVNOLjXls', 'MC8zMC8zZjhjNWNjNC03YTEzLTQzY2EtYWQyZi1hMTEyNjdkZjA0NWEucG5n'),
  'Omaha Supernovas': mlv('Supernovas', 'fQQcCGjXgEsiTn9AizuVETq63Wf_UhlQ2I45MW141wA', 'MC8zMC8xYmMzMzhlNy05ZWE1LTRkZjgtYjU1Ni0xNjQxZmZiMTUyODkucG5n'),
  'Orlando Valkyries': mlv('Valkyries', '8Qn8Bk2sGnMwtwJoxZX8KSKcNCbfIyMe-KwYyrUb8dg', 'MC8zMC9kNjViOGQyZC1iMmUwLTQ3OWQtYjBmOS1kMWVkOWUxYjczMTYucG5n'),
  'Vegas Thrill': mlv('Thrill', 'mmIVTJtPk5ErNPEbzIm9nQzgo83ZqJLqNLTPxQNAKWw', 'MC8zMC9mYWVlYjlhYi03OTJlLTQ3ZTItOGM4Ni1lYzk1ODEzN2VlZDYucG5n'),
};

export interface Matchup {
  home: Team;
  away: Team;
}

// Match names are "Home vs Away".
export function findMatchup(name: string | null): Matchup | null {
  const [home, away] = (name ?? '').split(' vs ').map((side) => TEAMS[side]);
  return home && away ? { home, away } : null;
}

// Which pro league a match belongs to, or null for college. The all-star
// match has no teams, only the league's name.
export function leagueOf(name: string | null): League | null {
  return findMatchup(name)?.home.league ?? (/\bLOVB\b/.test(name ?? '') ? 'lovb' : null);
}

const logo = (side: Team) => `<img src="${side.mark}" alt="" loading="lazy" />`;

// Popup row: the two marks on white tiles, then the team names.
export function matchupRow({ home, away }: Matchup): string {
  return `<span class="popup-matchup">
    <span class="popup-matchup-tile">${logo(home)}</span>
    <span class="popup-matchup-vs">vs</span>
    <span class="popup-matchup-tile">${logo(away)}</span>
    <span class="popup-matchup-names">${home.short}<br />${away.short}</span>
  </span>`;
}

export function wordmarkBanner({ home }: Matchup): string {
  return home.wordmark ? `<div class="popup-wordmark"><img src="${home.wordmark}" alt="" /></div>` : '';
}
