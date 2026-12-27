import { formatSchedule } from './schedule';
import { findMatchup, matchupRow, wordmarkBanner } from './teamLogos';
import { buildMapsHref } from './address';
import { buildExternalLinkHref, getExternalLinkLabel } from './externalLink';
import { logExternalLinkClick } from '../analytics/logExternalLinkClick';
import type { Listing } from '../../types/listing';

// Popup for an arena hosting several matches. One pin per venue: a pin per
// match would stack a dozen identical markers on the same spot. A game's
// address always starts with its venue name ("Intuit Dome, Inglewood, CA").
export function buildVenuePopupContent(games: Listing[]): HTMLElement {
  const [next] = games;
  const [venue, ...rest] = (next.address ?? next.city ?? 'Venue').split(', ');

  // A home team's arena gets its wordmark across the top.
  const home = findMatchup(next.name);

  const container = document.createElement('div');
  container.className = 'listing-popup popup-venue';
  container.innerHTML = `
    ${home ? wordmarkBanner(home) : ''}
    <div class="popup-title-row">
      <strong class="popup-title">${venue}</strong>
      <span class="popup-kind-badge popup-kind-game">Spectate</span>
    </div>
    <a class="popup-address" href="${buildMapsHref(next)}" target="_blank" rel="noopener noreferrer">📍 ${rest.join(', ') || venue}</a>
    <div class="popup-meta">${games.length} upcoming matches</div>
    <ul class="popup-matches">
      ${games
        .map((game) => {
          const matchup = findMatchup(game.name);
          return `<li data-id="${game.id}">
        <span class="popup-match-when">${formatSchedule(game)}</span>
        <a class="popup-match-name" href="/courts/${game.slug}" aria-label="${game.name}">${matchup ? matchupRow(matchup) : game.name}</a>
        ${game.external_link ? `<a class="popup-link" href="${buildExternalLinkHref(game.external_link)}" target="_blank" rel="noopener noreferrer">${getExternalLinkLabel(game.external_link, 'game')} ↗</a>` : ''}
      </li>`;
        })
        .join('')}
    </ul>
  `;

  container.querySelectorAll<HTMLAnchorElement>('.popup-link').forEach((link) => {
    link.addEventListener('click', () => logExternalLinkClick(link.closest('li')!.dataset.id!));
  });

  return container;
}
