/**
 * PhotoGallery Component
 * Renders all 25 wedding photographs (5.jpg through 29.jpg) in a responsive,
 * balanced shortest-column masonry layout without cropping or forced heights.
 */

import { GALLERY_PHOTOS } from '../data/weddingData.js';

function getColumnCount(width) {
  return width >= 768 ? 3 : 2;
}

export function createPhotoGallery({ onSelectPhoto }) {
  const section = document.createElement('section');
  section.id = 'gallery';
  section.className = 'gallery-section';
  section.setAttribute('aria-label', 'Wedding photo gallery');

  const header = document.createElement('header');
  header.className = 'gallery-header reveal-once';
  header.innerHTML = `
    <p class="gallery-header__eyebrow">Our Moments Together</p>
    <h2 class="gallery-header__title">Captured Memories</h2>
    <p class="gallery-header__subtitle">Tap any photograph to view it in full</p>
  `;

  const grid = document.createElement('div');
  grid.className = 'masonry-grid reveal-once';

  // Create persistent button elements once so layout shifts across breakpoints never reload images
  const items = GALLERY_PHOTOS.map((photo, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'gallery-item';
    button.setAttribute('aria-label', `Open photograph ${index + 1} of ${GALLERY_PHOTOS.length}: ${photo.alt}`);

    const img = document.createElement('img');
    img.src = photo.src;
    img.alt = photo.alt;
    img.width = photo.width;
    img.height = photo.height;
    img.loading = 'lazy';
    img.decoding = 'async';

    button.appendChild(img);
    button.addEventListener('click', () => onSelectPhoto(index, button));

    return {
      button,
      aspectRatioHeight: photo.height / photo.width,
    };
  });

  let activeColCount = 0;

  const layoutColumns = () => {
    const nextColCount = getColumnCount(window.innerWidth);
    if (nextColCount === activeColCount) return;
    activeColCount = nextColCount;

    const heights = new Array(nextColCount).fill(0);
    const columns = Array.from({ length: nextColCount }, () => {
      const col = document.createElement('div');
      col.className = 'masonry-column';
      return col;
    });

    items.forEach(({ button, aspectRatioHeight }) => {
      let shortestIndex = 0;
      for (let i = 1; i < nextColCount; i += 1) {
        if (heights[i] < heights[shortestIndex]) {
          shortestIndex = i;
        }
      }
      columns[shortestIndex].appendChild(button);
      heights[shortestIndex] += aspectRatioHeight;
    });

    grid.replaceChildren(...columns);
  };

  layoutColumns();

  let resizeTimer = null;
  window.addEventListener('resize', () => {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(layoutColumns, 120);
  });

  section.append(header, grid);

  return {
    section,
    revealTargets: [header, grid],
  };
}
