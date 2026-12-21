/**
 * LightboxModal Component
 * Full-resolution, uncropped photograph viewer supporting mouse, keyboard,
 * Escape close, focus trapping, scroll lock, and mobile horizontal touch swipes.
 */

import { GALLERY_PHOTOS } from '../data/weddingData.js';

export function createLightboxModal({ onOpenChange }) {
  const modal = document.createElement('div');
  modal.className = 'lightbox';
  modal.setAttribute('role', 'dialog');
  modal.setAttribute('aria-modal', 'true');
  modal.setAttribute('aria-label', 'Full photograph viewer');
  modal.hidden = true;

  modal.innerHTML = `
    <div class="lightbox__topbar">
      <p class="lightbox__counter" aria-live="polite">1 / ${GALLERY_PHOTOS.length}</p>
      <button type="button" class="lightbox__close" aria-label="Close photograph viewer">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true">
          <path d="M18 6L6 18M6 6l12 12" />
        </svg>
      </button>
    </div>

    <div class="lightbox__stage">
      <button type="button" class="lightbox__nav-desktop lightbox__nav-desktop--prev" aria-label="Previous photograph">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M15 18l-6-6 6-6" />
        </svg>
      </button>

      <figure class="lightbox__figure">
        <img class="lightbox__image" src="" alt="" decoding="async" />
      </figure>

      <button type="button" class="lightbox__nav-desktop lightbox__nav-desktop--next" aria-label="Next photograph">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M9 18l6-6-6-6" />
        </svg>
      </button>
    </div>

    <div class="lightbox__bottombar">
      <button type="button" class="lightbox__nav-mobile lightbox__nav-mobile--prev" aria-label="Previous photograph">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M15 18l-6-6 6-6" />
        </svg>
        <span>Prev</span>
      </button>
      <p class="lightbox__swipe-hint" aria-hidden="true">Swipe</p>
      <button type="button" class="lightbox__nav-mobile lightbox__nav-mobile--next" aria-label="Next photograph">
        <span>Next</span>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M9 18l6-6-6-6" />
        </svg>
      </button>
    </div>
  `;

  const counterEl = modal.querySelector('.lightbox__counter');
  const closeBtn = modal.querySelector('.lightbox__close');
  const stageEl = modal.querySelector('.lightbox__stage');
  const imageEl = modal.querySelector('.lightbox__image');
  const prevDesktopBtn = modal.querySelector('.lightbox__nav-desktop--prev');
  const nextDesktopBtn = modal.querySelector('.lightbox__nav-desktop--next');
  const prevMobileBtn = modal.querySelector('.lightbox__nav-mobile--prev');
  const nextMobileBtn = modal.querySelector('.lightbox__nav-mobile--next');

  let currentIndex = 0;
  let isOpen = false;
  let lastTriggerEl = null;

  const renderPhoto = (index) => {
    const total = GALLERY_PHOTOS.length;
    currentIndex = (index + total) % total;
    const photo = GALLERY_PHOTOS[currentIndex];

    imageEl.src = photo.src;
    imageEl.alt = photo.alt;
    imageEl.width = photo.width;
    imageEl.height = photo.height;
    counterEl.textContent = `${currentIndex + 1} / ${total}`;
  };

  const open = (index, triggerEl = null) => {
    lastTriggerEl = triggerEl || document.activeElement;
    renderPhoto(index);

    modal.hidden = false;
    isOpen = true;
    onOpenChange?.(true);

    requestAnimationFrame(() => {
      modal.classList.add('is-open');
      closeBtn.focus({ preventScroll: true });
    });
  };

  const close = () => {
    if (!isOpen) return;
    isOpen = false;
    modal.classList.remove('is-open');
    onOpenChange?.(false);

    window.setTimeout(() => {
      if (!isOpen) {
        modal.hidden = true;
      }
    }, 220);

    if (lastTriggerEl && typeof lastTriggerEl.focus === 'function') {
      lastTriggerEl.focus({ preventScroll: true });
    }
  };

  const showPrev = () => renderPhoto(currentIndex - 1);
  const showNext = () => renderPhoto(currentIndex + 1);

  closeBtn.addEventListener('click', close);
  prevDesktopBtn.addEventListener('click', showPrev);
  nextDesktopBtn.addEventListener('click', showNext);
  prevMobileBtn.addEventListener('click', showPrev);
  nextMobileBtn.addEventListener('click', showNext);

  // Tap backdrop outside the photograph to dismiss
  stageEl.addEventListener('click', (event) => {
    if (event.target === stageEl) {
      close();
    }
  });

  // Keyboard navigation & focus trap
  document.addEventListener('keydown', (event) => {
    if (!isOpen) return;

    if (event.key === 'Escape') {
      event.preventDefault();
      close();
      return;
    }

    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      showPrev();
      return;
    }

    if (event.key === 'ArrowRight') {
      event.preventDefault();
      showNext();
      return;
    }

    if (event.key === 'Tab') {
      const focusable = Array.from(modal.querySelectorAll('button')).filter(
        (btn) => btn.offsetParent !== null
      );
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });

  // Mobile horizontal swipe gestures
  let touchStartX = 0;
  let touchStartY = 0;
  let isTrackingSwipe = false;

  stageEl.addEventListener(
    'touchstart',
    (event) => {
      if (!isOpen || event.touches.length !== 1) return;
      touchStartX = event.touches[0].clientX;
      touchStartY = event.touches[0].clientY;
      isTrackingSwipe = true;
    },
    { passive: true }
  );

  stageEl.addEventListener(
    'touchend',
    (event) => {
      if (!isOpen || !isTrackingSwipe || event.changedTouches.length !== 1) return;
      isTrackingSwipe = false;

      const dx = event.changedTouches[0].clientX - touchStartX;
      const dy = event.changedTouches[0].clientY - touchStartY;

      if (Math.abs(dx) >= 44 && Math.abs(dx) > Math.abs(dy) * 1.25) {
        if (dx < 0) {
          showNext();
        } else {
          showPrev();
        }
      }
    },
    { passive: true }
  );

  return {
    element: modal,
    open,
    close,
  };
}
