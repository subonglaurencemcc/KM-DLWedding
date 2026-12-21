/**
 * AudioController Component
 * Single persistent HTMLAudioElement instance for "Your Love (Piano Version)" (assets/music.mp3).
 * Starts only after tapping the OPEN seal, fades in gently, and preserves state while scrolling.
 */

import { COUPLE_INFO } from '../data/weddingData.js';

const TARGET_VOLUME = 0.52;
const FADE_DURATION_MS = 2200;

export function createAudioController() {
  const container = document.createElement('div');
  container.className = 'audio-controls';
  container.setAttribute('role', 'region');
  container.setAttribute('aria-label', 'Background music controls');
  container.hidden = true;

  container.innerHTML = `
    <span class="audio-controls__label">${COUPLE_INFO.audioTitle}</span>
    <button
      type="button"
      class="audio-controls__btn audio-controls__toggle"
      aria-label="Pause background music"
      aria-pressed="false"
      title="Pause or resume music"
    ></button>
    <button
      type="button"
      class="audio-controls__btn audio-controls__mute"
      aria-label="Mute background music"
      aria-pressed="false"
      title="Mute or unmute music"
    ></button>
    <span class="audio-controls__status" hidden>Music unavailable</span>
  `;

  const labelEl = container.querySelector('.audio-controls__label');
  const toggleBtn = container.querySelector('.audio-controls__toggle');
  const muteBtn = container.querySelector('.audio-controls__mute');
  const statusEl = container.querySelector('.audio-controls__status');

  const audio = new Audio(COUPLE_INFO.audioPath);
  audio.loop = true;
  audio.preload = 'auto';
  audio.volume = 0;

  let isUnavailable = false;
  let fadeFrameId = null;

  const cancelFade = () => {
    if (fadeFrameId !== null) {
      window.cancelAnimationFrame(fadeFrameId);
      fadeFrameId = null;
    }
  };

  const renderIcons = () => {
    const isPlaying = !audio.paused && !audio.ended;
    const isMuted = audio.muted;

    toggleBtn.setAttribute('aria-label', isPlaying ? 'Pause background music' : 'Play background music');
    toggleBtn.setAttribute('aria-pressed', String(!isPlaying));
    toggleBtn.innerHTML = isPlaying
      ? `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>`
      : `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13l11-6.5-11-6.5z"/></svg>`;

    muteBtn.setAttribute('aria-label', isMuted ? 'Unmute background music' : 'Mute background music');
    muteBtn.setAttribute('aria-pressed', String(isMuted));
    muteBtn.innerHTML = isMuted
      ? `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5L6 9H2v6h4l5 4V5z"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>`
      : `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5L6 9H2v6h4l5 4V5z"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>`;
  };

  const markUnavailable = () => {
    isUnavailable = true;
    cancelFade();
    toggleBtn.disabled = true;
    muteBtn.disabled = true;
    labelEl.hidden = true;
    statusEl.hidden = false;
    renderIcons();
  };

  const fadeInVolume = (fromVol = 0, toVol = TARGET_VOLUME) => {
    cancelFade();
    const startTime = performance.now();

    const step = (now) => {
      if (audio.paused || isUnavailable) {
        fadeFrameId = null;
        return;
      }
      const progress = Math.min((now - startTime) / FADE_DURATION_MS, 1);
      // Ease-out gentle volume rise
      const eased = 1 - Math.pow(1 - progress, 2);
      try {
        audio.volume = fromVol + (toVol - fromVol) * eased;
      } catch {
        // Ignore read-only volume platforms such as mobile Safari
      }
      if (progress < 1) {
        fadeFrameId = window.requestAnimationFrame(step);
      } else {
        fadeFrameId = null;
      }
    };

    fadeFrameId = window.requestAnimationFrame(step);
  };

  audio.addEventListener('error', markUnavailable);
  audio.addEventListener('play', renderIcons);
  audio.addEventListener('pause', renderIcons);
  audio.addEventListener('volumechange', renderIcons);

  const playWithFadeIn = () => {
    if (isUnavailable) return;
    try {
      audio.volume = 0;
    } catch {
      // No-op on read-only hardware volume devices
    }

    const playPromise = audio.play();
    if (playPromise && typeof playPromise.then === 'function') {
      playPromise
        .then(() => fadeInVolume(0, TARGET_VOLUME))
        .catch((err) => {
          if (audio.error || (err && err.name === 'NotSupportedError')) {
            markUnavailable();
          } else {
            renderIcons();
          }
        });
    } else {
      fadeInVolume(0, TARGET_VOLUME);
    }
  };

  toggleBtn.addEventListener('click', () => {
    if (isUnavailable) return;
    if (audio.paused) {
      playWithFadeIn();
    } else {
      cancelFade();
      audio.pause();
    }
  });

  muteBtn.addEventListener('click', () => {
    if (isUnavailable) return;
    audio.muted = !audio.muted;
    renderIcons();
  });

  const startOnOpen = () => {
    playWithFadeIn();
  };

  const show = () => {
    container.hidden = false;
    requestAnimationFrame(() => {
      container.classList.add('is-visible');
    });
  };

  renderIcons();

  return {
    element: container,
    audioElement: audio,
    startOnOpen,
    show,
  };
}
