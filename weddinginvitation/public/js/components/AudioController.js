/**
 * Background Audio Engine
 * Single persistent HTMLAudioElement instance for "Your Love (Piano Version)" (assets/music.mp3).
 * Starts only after tapping the OPEN seal, fades in gently, and handles missing files gracefully.
 */

import { COUPLE_INFO } from '../data/weddingData.js';

const TARGET_VOLUME = 0.52;
const FADE_DURATION_MS = 2200;

export function createAudioController() {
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

  const markUnavailable = () => {
    isUnavailable = true;
    cancelFade();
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

  const startOnOpen = () => {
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
          }
        });
    } else {
      fadeInVolume(0, TARGET_VOLUME);
    }
  };

  return {
    audioElement: audio,
    startOnOpen,
    get isUnavailable() {
      return isUnavailable;
    },
  };
}
