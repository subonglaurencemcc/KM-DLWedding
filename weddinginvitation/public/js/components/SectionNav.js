/**
 * SectionNav Component
 * Discreet bottom navigation pill revealed after the envelope opens.
 * Updates automatically on scroll and smoothly navigates without locking scroll.
 */

import { NAV_SECTIONS } from '../data/weddingData.js';
import { revealImmediately } from '../utils/revealObserver.js';

export function createSectionNav() {
  const nav = document.createElement('nav');
  nav.className = 'section-nav';
  nav.setAttribute('aria-label', 'Invitation section navigation');
  nav.hidden = true;

  const list = document.createElement('ul');
  list.className = 'section-nav__list';

  const buttonMap = new Map();

  NAV_SECTIONS.forEach((item) => {
    const li = document.createElement('li');
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'section-nav__btn';
    btn.textContent = item.label;
    btn.dataset.targetId = item.id;
    btn.setAttribute('aria-label', item.ariaLabel);

    btn.addEventListener('click', () => {
      const target = document.getElementById(item.id);
      if (!target) return;

      // Ensure target and any intermediate revealable cards appear seamlessly
      document.querySelectorAll('.reveal-once').forEach((el) => {
        if (target === el || target.contains(el)) {
          revealImmediately(el);
        }
      });

      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
    });

    li.appendChild(btn);
    list.appendChild(li);
    buttonMap.set(item.id, btn);
  });

  nav.appendChild(list);

  let activeId = 'page-1';

  const setActive = (nextId) => {
    if (!nextId || nextId === activeId) return;
    activeId = nextId;
    buttonMap.forEach((btn, id) => {
      const isMatch = id === nextId;
      btn.classList.toggle('is-active', isMatch);
      if (isMatch) {
        btn.setAttribute('aria-current', 'location');
      } else {
        btn.removeAttribute('aria-current');
      }
    });
  };

  // Initialize active state on Card 1
  const firstBtn = buttonMap.get('page-1');
  if (firstBtn) {
    firstBtn.classList.add('is-active');
    firstBtn.setAttribute('aria-current', 'location');
  }

  let rafPending = false;

  const updateActiveSectionFromScroll = () => {
    rafPending = false;

    const scrollBottom = window.scrollY + window.innerHeight;
    const docHeight = document.documentElement.scrollHeight;

    // Highlight Closing when scrolled near the bottom of the document
    if (docHeight - scrollBottom <= 90) {
      setActive('closing');
      return;
    }

    const focalY = window.innerHeight * 0.38;
    let current = NAV_SECTIONS[0].id;

    for (const item of NAV_SECTIONS) {
      const el = document.getElementById(item.id);
      if (!el) continue;
      const rect = el.getBoundingClientRect();
      if (rect.top <= focalY) {
        current = item.id;
      }
    }

    setActive(current);
  };

  const onScrollOrResize = () => {
    if (rafPending) return;
    rafPending = true;
    window.requestAnimationFrame(updateActiveSectionFromScroll);
  };

  window.addEventListener('scroll', onScrollOrResize, { passive: true });
  window.addEventListener('resize', onScrollOrResize, { passive: true });

  const show = () => {
    nav.hidden = false;
    updateActiveSectionFromScroll();
    requestAnimationFrame(() => {
      nav.classList.add('is-visible');
    });
  };

  return {
    element: nav,
    show,
  };
}
