/**
 * InvitationPages Component
 * Renders Hero Card 1 (with pre-mounted 1-hero.jpg under the closed envelope)
 * and sequential Invitation Pages 2–4 with one-time reveal animation.
 */

import { INVITATION_PAGES } from '../data/weddingData.js';
import { createEnvelopeLayer } from './EnvelopeExperience.js';

export function createHeroSection({ onOpenStart, onOpenComplete }) {
  const heroPage = INVITATION_PAGES[0];

  const section = document.createElement('section');
  section.id = heroPage.id;
  section.className = 'hero-section';
  section.setAttribute('aria-label', heroPage.title);

  const stage = document.createElement('div');
  stage.className = 'hero-card-stage';

  // Pre-mounted underneath the closed envelope from initial load (never swapped mid-animation)
  const figure = document.createElement('figure');
  figure.className = 'hero-card-figure';

  const img = document.createElement('img');
  img.src = heroPage.src;
  img.alt = heroPage.alt;
  img.width = heroPage.width;
  img.height = heroPage.height;
  img.decoding = 'async';
  img.fetchPriority = 'high';

  figure.appendChild(img);
  stage.appendChild(figure);

  const cueSlot = document.createElement('div');
  cueSlot.className = 'hero-cue-slot';

  const tapInstruction = document.createElement('p');
  tapInstruction.className = 'tap-instruction';
  tapInstruction.textContent = 'Tap the seal to open';

  const scrollGuidance = document.createElement('button');
  scrollGuidance.type = 'button';
  scrollGuidance.className = 'scroll-guidance';
  scrollGuidance.setAttribute('aria-label', 'Scroll down to view remaining invitation pages');
  scrollGuidance.hidden = true;
  scrollGuidance.innerHTML = `
    <span>Scroll down</span>
    <svg class="scroll-guidance__arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M6 9l6 6 6-6" />
    </svg>
  `;

  scrollGuidance.addEventListener('click', () => {
    const nextPage = document.getElementById('page-2');
    if (nextPage) {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      nextPage.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
    }
  });

  cueSlot.append(tapInstruction, scrollGuidance);

  const envelope = createEnvelopeLayer({
    onOpenStart: () => {
      tapInstruction.classList.add('is-hidden');
      onOpenStart?.();
    },
    onOpenComplete: () => {
      stage.classList.add('is-opened');
      scrollGuidance.hidden = false;
      requestAnimationFrame(() => {
        scrollGuidance.classList.add('is-visible');
      });
      onOpenComplete?.();
    },
  });

  stage.appendChild(envelope.element);
  section.append(stage, cueSlot);

  return { section, stage };
}

export function createSubsequentInvitationPages() {
  const container = document.createElement('section');
  container.className = 'invitation-sequence';
  container.setAttribute('aria-label', 'Wedding invitation details and entourage pages');

  const pageElements = [];

  INVITATION_PAGES.slice(1).forEach((page) => {
    const article = document.createElement('article');
    article.id = page.id;
    article.className = 'invitation-page reveal-once';
    article.setAttribute('aria-label', page.title);

    const figure = document.createElement('figure');
    figure.className = 'invitation-card';

    const img = document.createElement('img');
    img.src = page.src;
    img.alt = page.alt;
    img.width = page.width;
    img.height = page.height;
    img.loading = 'lazy';
    img.decoding = 'async';

    figure.appendChild(img);
    article.appendChild(figure);
    container.appendChild(article);
    pageElements.push(article);
  });

  return { container, pageElements };
}
