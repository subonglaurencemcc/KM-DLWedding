/**
 * ClosingSection Component
 * Presents a gracious thank-you message, couple names, confirmed wedding details
 * directly from the supplied cards, and clearly marked placeholders for unconfirmed items.
 */

import { COUPLE_INFO } from '../data/weddingData.js';

export function createClosingSection({ onBackToTop }) {
  const section = document.createElement('footer');
  section.id = 'closing';
  section.className = 'closing-section';
  section.setAttribute('aria-label', 'Closing thank-you and wedding summary');

  section.innerHTML = `
    <div class="closing-card reveal-once">
      <p class="closing-card__eyebrow">With Love &amp; Gratitude</p>
      <h2 class="closing-card__names">${COUPLE_INFO.names}</h2>

      <p class="closing-card__message">
        Thank you for sharing in our joy, our prayers, and our celebration. Your presence means more to us than words can express as we begin this new chapter together.
      </p>

      <div class="closing-details">
        <div class="closing-details__item">
          <span class="closing-details__label">Date &amp; Time</span>
          <span class="closing-details__value">${COUPLE_INFO.date} &middot; <span class="nowrap">${COUPLE_INFO.time}</span></span>
          <span class="closing-details__placeholder">Guests are kindly invited to arrive by <span class="nowrap">${COUPLE_INFO.arrivalTime}</span></span>
        </div>

        <div class="closing-details__item">
          <span class="closing-details__label">Venue</span>
          <span class="closing-details__value">${COUPLE_INFO.venue}</span>
          <span class="closing-details__placeholder">[Church Ceremony Name / Full Street Address — Pending Confirmation]</span>
        </div>

        <div class="closing-details__item">
          <span class="closing-details__label">RSVP</span>
          <span class="closing-details__value">On or before ${COUPLE_INFO.rsvpDeadline} via ${COUPLE_INFO.rsvpMethod}</span>
          <span class="closing-details__placeholder">[Direct Facebook Messenger Link / Contact Number — Pending Confirmation]</span>
        </div>
      </div>

      <button type="button" class="closing-top-btn" aria-label="Scroll back to the first invitation card">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M18 15l-6-6-6 6" />
        </svg>
        <span>Back to Card 1</span>
      </button>
    </div>
  `;

  const backBtn = section.querySelector('.closing-top-btn');
  backBtn.addEventListener('click', () => {
    onBackToTop?.();
  });

  return {
    section,
    revealTarget: section.querySelector('.reveal-once'),
  };
}
