/**
 * InvitationBanner Component
 * Displays the exact supplied invitation message between the invitation pages and gallery.
 */

import { COUPLE_INFO } from '../data/weddingData.js';

function createFlourishSvg(flipped = false) {
  return `
    <svg
      class="flourish-divider"
      viewBox="0 0 240 28"
      fill="none"
      aria-hidden="true"
      ${flipped ? 'style="transform: scaleY(-1);"' : ''}
    >
      <path
        d="M8 15 C42 15, 76 15, 102 15 C109 15, 113 8, 120 8 C127 8, 131 15, 138 15 C164 15, 198 15, 232 15"
        stroke="currentColor"
        stroke-width="1.15"
        stroke-linecap="round"
      />
      <path
        d="M112 15 C112 20, 116 23, 120 23 C124 23, 128 20, 128 15"
        stroke="currentColor"
        stroke-width="1.1"
        stroke-linecap="round"
      />
      <path
        d="M8 15 C15 11, 22 10, 26 14 C23 18, 16 18, 13 15"
        stroke="currentColor"
        stroke-width="1"
        stroke-linecap="round"
      />
      <path
        d="M232 15 C225 11, 218 10, 214 14 C217 18, 224 18, 227 15"
        stroke="currentColor"
        stroke-width="1"
        stroke-linecap="round"
      />
    </svg>
  `;
}

export function createInvitationBanner() {
  const section = document.createElement('section');
  section.id = 'invitation-message';
  section.className = 'invitation-banner';
  section.setAttribute('aria-label', 'Invitation message');

  section.innerHTML = `
    <div class="invitation-banner__inner reveal-once">
      ${createFlourishSvg(false)}
      <p class="invitation-banner__quote">
        ${COUPLE_INFO.bannerPrefix}
        <span class="invitation-banner__forever">${COUPLE_INFO.bannerEmphasis}</span>
      </p>
      ${createFlourishSvg(true)}
    </div>
  `;

  return {
    section,
    revealTarget: section.querySelector('.reveal-once'),
  };
}
