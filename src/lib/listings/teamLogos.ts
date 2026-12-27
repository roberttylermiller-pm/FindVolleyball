// LOVB team artwork for pro matches, served from lovb.com (not copied into
// this repo). The logos are LOVB's trademarks. College matches and the
// All-Star match have none and keep the text layout.
const BASE = 'https://www.lovb.com/api/media/file/';

interface Team {
  short: string;
  mark: string;
  wordmark: string;
}

const team = (short: string, mark: string, wordmark: string): Team => ({
  short,
  mark: `${BASE}${mark}?prefix=media`,
  wordmark: `${BASE}${wordmark}?prefix=media`,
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
  return `<div class="popup-wordmark"><img src="${home.wordmark}" alt="" /></div>`;
}
