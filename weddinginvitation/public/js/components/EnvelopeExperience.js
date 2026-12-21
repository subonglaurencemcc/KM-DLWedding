/**
 * EnvelopeExperience Component
 * Layered 4-flap stationary overhead envelope with physical hinged paper folding:
 * each flap folds open smoothly around its outer crease (front outer paper -> inner paper lining),
 * carrying the embossed gold OPEN seal and attached baby's breath stems on the left flap.
 */

const BABYS_BREATH_SVG = `
  <svg class="babys-breath-svg" viewBox="0 0 180 206" fill="none">
    <!-- Stem 1 (upper reach) -->
    <path d="M96 112 C82 86, 66 56, 48 26" stroke="#78887b" stroke-width="1.7" stroke-linecap="round" />
    <path d="M74 68 C60 60, 48 54, 34 48" stroke="#859588" stroke-width="1.2" stroke-linecap="round" />
    <path d="M62 48 C68 34, 72 24, 78 16" stroke="#859588" stroke-width="1.15" stroke-linecap="round" />

    <!-- Stem 2 (mid-upper diagonal) -->
    <path d="M99 114 C72 104, 46 92, 22 78" stroke="#738376" stroke-width="1.65" stroke-linecap="round" />
    <path d="M58 96 C48 84, 42 74, 34 64" stroke="#859588" stroke-width="1.15" stroke-linecap="round" />

    <!-- Stem 3 (lower-left tuck) -->
    <path d="M98 118 C72 132, 46 146, 26 164" stroke="#758679" stroke-width="1.65" stroke-linecap="round" />
    <path d="M64 137 C54 148, 48 160, 42 172" stroke="#859588" stroke-width="1.15" stroke-linecap="round" />

    <!-- Stem 4 (subtle lower tail) -->
    <path d="M104 118 C100 144, 90 168, 76 190" stroke="#78887b" stroke-width="1.55" stroke-linecap="round" />
    <path d="M96 154 C84 162, 72 168, 62 176" stroke="#859588" stroke-width="1.1" stroke-linecap="round" />

    <!-- Subtle sage-slate bud bases -->
    <g fill="#7d8f82">
      <circle cx="48" cy="29" r="2.2" />
      <circle cx="78" cy="18" r="1.9" />
      <circle cx="34" cy="51" r="2.1" />
      <circle cx="22" cy="80" r="2.2" />
      <circle cx="34" cy="66" r="1.9" />
      <circle cx="26" cy="166" r="2.2" />
      <circle cx="42" cy="174" r="2" />
      <circle cx="76" cy="192" r="2" />
    </g>

    <!-- Delicate Baby's Breath Florets -->
    <g fill="#ffffff" stroke="#bac4be" stroke-width="0.75">
      <circle cx="48" cy="26" r="5.5" />
      <circle cx="42" cy="21" r="3.4" />
      <circle cx="55" cy="22" r="3.4" />
      <circle cx="45" cy="32" r="3.4" />
      <circle cx="78" cy="16" r="4.6" />
      <circle cx="73" cy="12" r="2.8" />
      <circle cx="83" cy="14" r="2.8" />
      <circle cx="34" cy="48" r="5" />
      <circle cx="29" cy="44" r="3" />
      <circle cx="36" cy="54" r="3" />
      <circle cx="62" cy="40" r="4.2" />

      <circle cx="22" cy="78" r="5.2" />
      <circle cx="17" cy="73" r="3.2" />
      <circle cx="26" cy="72" r="3.1" />
      <circle cx="19" cy="84" r="3.2" />
      <circle cx="34" cy="64" r="4.4" />
      <circle cx="48" cy="84" r="4.6" />
      <circle cx="44" cy="96" r="4.1" />

      <circle cx="26" cy="164" r="5.2" />
      <circle cx="21" cy="159" r="3.2" />
      <circle cx="31" cy="168" r="3.1" />
      <circle cx="42" cy="172" r="4.5" />
      <circle cx="38" cy="177" r="2.8" />
      <circle cx="56" cy="145" r="4.4" />

      <circle cx="76" cy="190" r="4.8" />
      <circle cx="71" cy="186" r="2.9" />
      <circle cx="82" cy="192" r="2.9" />
      <circle cx="62" cy="176" r="4.2" />
      <circle cx="88" cy="162" r="4.2" />
    </g>

    <!-- Warm-cream floret centers -->
    <g fill="#d7c28e">
      <circle cx="48" cy="26" r="1.6" />
      <circle cx="78" cy="16" r="1.35" />
      <circle cx="34" cy="48" r="1.45" />
      <circle cx="62" cy="40" r="1.25" />
      <circle cx="22" cy="78" r="1.55" />
      <circle cx="34" cy="64" r="1.3" />
      <circle cx="48" cy="84" r="1.35" />
      <circle cx="26" cy="164" r="1.55" />
      <circle cx="42" cy="172" r="1.3" />
      <circle cx="56" cy="145" r="1.3" />
      <circle cx="76" cy="190" r="1.4" />
      <circle cx="62" cy="176" r="1.25" />
      <circle cx="88" cy="162" r="1.2" />
    </g>
  </svg>
`;

const WAX_SEAL_SVG = `
  <svg class="wax-seal-svg" viewBox="0 0 120 120" aria-hidden="true">
    <defs>
      <radialGradient id="goldWaxOuter" cx="34%" cy="28%" r="72%">
        <stop offset="0%" stop-color="#f7e8b2" />
        <stop offset="28%" stop-color="#dbb45e" />
        <stop offset="68%" stop-color="#b48734" />
        <stop offset="92%" stop-color="#7f591a" />
        <stop offset="100%" stop-color="#5d3f0e" />
      </radialGradient>

      <radialGradient id="goldWaxInner" cx="62%" cy="66%" r="65%">
        <stop offset="0%" stop-color="#e5c16f" />
        <stop offset="52%" stop-color="#bd903d" />
        <stop offset="88%" stop-color="#8d6520" />
        <stop offset="100%" stop-color="#6b4912" />
      </radialGradient>

      <linearGradient id="goldEmbossedText" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#fbf0c4" />
        <stop offset="45%" stop-color="#e2be6c" />
        <stop offset="100%" stop-color="#9e7426" />
      </linearGradient>
    </defs>

    <path
      d="M60 6 C72 6, 84 9, 93 16 C103 24, 111 35, 113 48 C115 62, 113 76, 105 89 C97 101, 84 111, 70 113 C55 116, 40 113, 27 104 C16 96, 8 83, 7 69 C5 55, 8 39, 17 26 C26 15, 42 6, 60 6 Z"
      fill="url(#goldWaxOuter)"
      stroke="#6a4913"
      stroke-opacity="0.35"
      stroke-width="1"
    />

    <path
      d="M23 29 C32 16, 47 10, 62 11 C78 12, 92 20, 100 32"
      fill="none"
      stroke="#fff4ce"
      stroke-opacity="0.45"
      stroke-width="2"
      stroke-linecap="round"
    />

    <circle
      cx="60"
      cy="60"
      r="39"
      fill="url(#goldWaxInner)"
      stroke="#64440f"
      stroke-opacity="0.55"
      stroke-width="2.2"
    />

    <circle
      cx="60"
      cy="60"
      r="35.5"
      fill="none"
      stroke="#f4de9c"
      stroke-opacity="0.48"
      stroke-width="1"
    />

    <text
      x="60.8"
      y="66.2"
      text-anchor="middle"
      font-family="'Cormorant Garamond', Georgia, serif"
      font-size="22"
      font-weight="700"
      letter-spacing="3.2"
      fill="#4d3209"
      fill-opacity="0.68"
    >OPEN</text>

    <text
      x="59.4"
      y="64.6"
      text-anchor="middle"
      font-family="'Cormorant Garamond', Georgia, serif"
      font-size="22"
      font-weight="700"
      letter-spacing="3.2"
      fill="#fff5cf"
      fill-opacity="0.72"
    >OPEN</text>

    <text
      x="60"
      y="65.3"
      text-anchor="middle"
      font-family="'Cormorant Garamond', Georgia, serif"
      font-size="22"
      font-weight="700"
      letter-spacing="3.2"
      fill="url(#goldEmbossedText)"
    >OPEN</text>
  </svg>
`;

export function createEnvelopeLayer({ onOpenStart, onOpenComplete }) {
  const envelopeLayer = document.createElement('div');
  envelopeLayer.className = 'envelope-layer';
  envelopeLayer.setAttribute('role', 'region');
  envelopeLayer.setAttribute('aria-label', 'Sealed wedding invitation envelope');

  envelopeLayer.innerHTML = `
    <div class="envelope-underglow" aria-hidden="true"></div>
    <div class="envelope-rim" aria-hidden="true"></div>

    <!-- Bottom Flap (Layer 1) -->
    <div class="flap-assembly flap-assembly--bottom" aria-hidden="true">
      <div class="flap-face flap-face--front">
        <div class="flap-paper flap-paper--bottom"></div>
        <svg class="flap-crease-svg" viewBox="0 0 138 198" preserveAspectRatio="none">
          <polyline
            points="0,198 60.7,91.1 69,83.2 77.3,91.1 138,198"
            fill="none"
            stroke="rgba(133, 148, 179, 0.34)"
            stroke-width="0.55"
          />
        </svg>
      </div>
      <div class="flap-face flap-face--back flap-face--back-y">
        <div class="flap-paper flap-paper--top flap-paper--lining"></div>
        <svg class="flap-crease-svg" viewBox="0 0 138 198" preserveAspectRatio="none">
          <polyline
            points="0,0 60.7,106.9 69,114.8 77.3,106.9 138,0"
            fill="none"
            stroke="rgba(119, 141, 182, 0.32)"
            stroke-width="0.6"
          />
        </svg>
      </div>
    </div>

    <!-- Top Flap (Layer 2) -->
    <div class="flap-assembly flap-assembly--top" aria-hidden="true">
      <div class="flap-face flap-face--front">
        <div class="flap-shadow flap-shadow--top">
          <div class="flap-paper flap-paper--top"></div>
        </div>
        <svg class="flap-crease-svg" viewBox="0 0 138 198" preserveAspectRatio="none">
          <polyline
            points="0,0 60.7,106.9 69,114.8 77.3,106.9 138,0"
            fill="none"
            stroke="rgba(133, 148, 179, 0.36)"
            stroke-width="0.55"
          />
          <polyline
            points="2,0 60.9,105.6 69,113.4 77.1,105.6 136,0"
            fill="none"
            stroke="rgba(255, 252, 244, 0.65)"
            stroke-width="0.45"
          />
        </svg>
      </div>
      <div class="flap-face flap-face--back flap-face--back-y">
        <div class="flap-paper flap-paper--bottom flap-paper--lining"></div>
        <svg class="flap-crease-svg" viewBox="0 0 138 198" preserveAspectRatio="none">
          <polyline
            points="0,198 60.7,91.1 69,83.2 77.3,91.1 138,198"
            fill="none"
            stroke="rgba(119, 141, 182, 0.32)"
            stroke-width="0.6"
          />
        </svg>
      </div>
    </div>

    <!-- Right Flap (Layer 3) -->
    <div class="flap-assembly flap-assembly--right" aria-hidden="true">
      <div class="flap-face flap-face--front">
        <div class="flap-shadow flap-shadow--right">
          <div class="flap-paper flap-paper--right"></div>
        </div>
        <svg class="flap-crease-svg" viewBox="0 0 138 198" preserveAspectRatio="none">
          <polyline
            points="138,0 59.3,87.1 55.2,99 59.3,110.9 138,198"
            fill="none"
            stroke="rgba(133, 148, 179, 0.36)"
            stroke-width="0.55"
          />
          <polyline
            points="137.4,1.2 60.2,87.6 56.2,99 60.2,110.4 137.4,196.8"
            fill="none"
            stroke="rgba(255, 252, 244, 0.7)"
            stroke-width="0.45"
          />
        </svg>
      </div>
      <div class="flap-face flap-face--back flap-face--back-x">
        <div class="flap-paper flap-paper--back-right flap-paper--lining"></div>
        <svg class="flap-crease-svg" viewBox="0 0 138 198" preserveAspectRatio="none">
          <polyline
            points="0,0 78.7,87.1 82.8,99 78.7,110.9 0,198"
            fill="none"
            stroke="rgba(119, 141, 182, 0.32)"
            stroke-width="0.6"
          />
        </svg>
      </div>
    </div>

    <!-- Left Flap (Layer 4 - Topmost): carries attached Baby's Breath stems & Gold OPEN Seal -->
    <div class="flap-assembly flap-assembly--left">
      <div class="flap-face flap-face--front">
        <div class="flap-shadow flap-shadow--left" aria-hidden="true">
          <div class="flap-paper flap-paper--left"></div>
        </div>

        <svg class="flap-crease-svg" viewBox="0 0 138 198" preserveAspectRatio="none" aria-hidden="true">
          <polyline
            points="0,0 80.0,87.1 84.2,99 80.0,110.9 0,198"
            fill="none"
            stroke="rgba(121, 140, 174, 0.38)"
            stroke-width="0.6"
          />
          <polyline
            points="0.8,1.5 79.1,87.6 83.1,99 79.1,110.4 0.8,196.5"
            fill="none"
            stroke="rgba(255, 253, 247, 0.85)"
            stroke-width="0.55"
          />
          <polyline
            class="flap-edge-glow"
            points="0,0 80.0,87.1 84.2,99 80.0,110.9 0,198"
            fill="none"
            stroke="rgba(255, 248, 224, 0.9)"
            stroke-width="1.8"
          />
        </svg>

        <!-- Four tiny Baby's Breath stems physically attached to Left Flap front -->
        <div class="babys-breath-cluster" aria-hidden="true">
          ${BABYS_BREATH_SVG}
        </div>

        <!-- Embossed Metallic Gold OPEN Wax Seal physically attached to Left Flap front -->
        <button
          type="button"
          class="wax-seal-btn"
          aria-label="Tap the gold OPEN wax seal to open your wedding invitation"
        >
          ${WAX_SEAL_SVG}
        </button>
      </div>

      <!-- Inner paper lining revealed once Left Flap folds past 90 degrees -->
      <div class="flap-face flap-face--back flap-face--back-x" aria-hidden="true">
        <div class="flap-paper flap-paper--back-left flap-paper--lining"></div>
        <svg class="flap-crease-svg" viewBox="0 0 138 198" preserveAspectRatio="none">
          <polyline
            points="138,0 58.0,87.1 53.8,99 58.0,110.9 138,198"
            fill="none"
            stroke="rgba(119, 141, 182, 0.32)"
            stroke-width="0.6"
          />
        </svg>
      </div>
    </div>
  `;

  const sealBtn = envelopeLayer.querySelector('.wax-seal-btn');
  let isLocked = false;

  const triggerOpen = () => {
    if (isLocked) return;
    isLocked = true;

    sealBtn.disabled = true;
    sealBtn.setAttribute('aria-disabled', 'true');
    envelopeLayer.classList.add('is-opening');

    onOpenStart?.();

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const totalMs = reducedMotion ? 380 : 1850;

    window.setTimeout(() => {
      envelopeLayer.classList.add('is-complete');
      envelopeLayer.setAttribute('aria-hidden', 'true');
      onOpenComplete?.();
    }, totalMs);
  };

  sealBtn.addEventListener('click', triggerOpen);

  return {
    element: envelopeLayer,
    triggerOpen,
  };
}
