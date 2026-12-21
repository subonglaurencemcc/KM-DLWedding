/**
 * Main Application Entry
 * Composes the wedding invitation experience, coordinates scroll locking
 * during sealed envelope and lightbox states, and initializes one-time reveals.
 */

import { createHeroSection, createSubsequentInvitationPages } from './components/InvitationPages.js';
import { createInvitationBanner } from './components/InvitationBanner.js';
import { createPhotoGallery } from './components/PhotoGallery.js';
import { createLightboxModal } from './components/LightboxModal.js';
import { createClosingSection } from './components/ClosingSection.js';
import { createSectionNav } from './components/SectionNav.js';
import { createAudioController } from './components/AudioController.js';
import { observeRevealOnce, revealImmediately } from './utils/revealObserver.js';

function initWeddingInvitation() {
  const root = document.getElementById('app');
  if (!root) return;

  let isEnvelopeOpened = false;
  let isLightboxOpen = false;

  const syncScrollLock = () => {
    const shouldLock = !isEnvelopeOpened || isLightboxOpen;
    document.body.classList.toggle('is-scroll-locked', shouldLock);
  };

  // Start locked on the sealed overhead envelope at scroll top
  window.scrollTo(0, 0);
  syncScrollLock();

  const audioController = createAudioController();
  const sectionNav = createSectionNav();

  let lightbox = null;
  lightbox = createLightboxModal({
    onOpenChange: (openState) => {
      isLightboxOpen = openState;
      syncScrollLock();
    },
  });

  const main = document.createElement('main');
  main.id = 'main-content';

  const postEnvelopeContent = document.createElement('div');
  postEnvelopeContent.className = 'post-envelope-flow';
  postEnvelopeContent.inert = true;

  const hero = createHeroSection({
    onOpenStart: () => {
      // Begin music playback immediately inside the OPEN seal user gesture
      audioController.startOnOpen();
    },
    onOpenComplete: () => {
      isEnvelopeOpened = true;
      postEnvelopeContent.inert = false;
      syncScrollLock();
      audioController.show();
      sectionNav.show();
    },
  });

  const subsequentPages = createSubsequentInvitationPages();
  const banner = createInvitationBanner();
  const gallery = createPhotoGallery({
    onSelectPhoto: (index, triggerEl) => {
      lightbox.open(index, triggerEl);
    },
  });
  const closing = createClosingSection({
    onBackToTop: () => {
      revealImmediately(subsequentPages.pageElements[0]);
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
    },
  });

  postEnvelopeContent.append(
    subsequentPages.container,
    banner.section,
    gallery.section,
    closing.section
  );

  main.append(hero.section, postEnvelopeContent);

  root.append(
    main,
    audioController.element,
    sectionNav.element,
    lightbox.element
  );

  // Set up one-time reveal animations for Pages 2–4, Banner, Gallery, and Closing
  observeRevealOnce([
    ...subsequentPages.pageElements,
    banner.revealTarget,
    ...gallery.revealTargets,
    closing.revealTarget,
  ]);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initWeddingInvitation);
} else {
  initWeddingInvitation();
}
