/**
 * One-time viewport reveal observer.
 * Reveals each element only once when it enters the viewport and never hides or replays it.
 */

export function observeRevealOnce(elements, { threshold = 0.02, rootMargin = '0px 0px -2% 0px' } = {}) {
  const list = Array.from(elements).filter(Boolean);
  if (list.length === 0) return () => {};

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (reducedMotion || !('IntersectionObserver' in window)) {
    list.forEach((el) => el.classList.add('is-revealed'));
    return () => {};
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-revealed');
        observer.unobserve(entry.target);
      });
    },
    { threshold, rootMargin }
  );

  list.forEach((el) => observer.observe(el));

  return () => observer.disconnect();
}

/**
 * Ensures an element (and optionally earlier pages) is revealed immediately if navigated to directly.
 */
export function revealImmediately(element) {
  if (element) {
    element.classList.add('is-revealed');
  }
}
