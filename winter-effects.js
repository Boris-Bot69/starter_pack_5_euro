/* --- START WINTER-EFFEKTE --- */
(() => {
  'use strict';

  function initWinterEffects() {
    if (document.documentElement.dataset.season !== 'winter') return;

    const scene = document.querySelector('.winter-scene');
    if (scene && !scene.querySelector('.winter-image')) {
      // Unsplash-MCP-Suche "snowy mountain cabin": Foto von Pierre-Alain Picard.
      // auto=format und srcset liefern passende Formate und Bildgroessen.
      // Die vom MCP gelieferte ixid bleibt fuer die Unsplash-Zuordnung erhalten.
      const photo = 'https://images.unsplash.com/photo-1633111210165-f376636f5b73?ixid=M3wxMTUxMTQ1fDB8MXxzZWFyY2h8N3x8c25vd3klMjBtb3VudGFpbiUyMGNhYmlufGVufDB8fHx8MTc5NjIyNjI2OXww&ixlib=rb-4.1.0';
      function photoUrl(width) {
        const url = new URL(photo);
        url.searchParams.set('auto', 'format');
        url.searchParams.set('fit', 'crop');
        url.searchParams.set('w', String(width));
        url.searchParams.set('q', '80');
        return url.href;
      }
      const credit = document.createElement('a');
      credit.className = 'winter-photo-credit';
      credit.href = 'https://unsplash.com/photos/2OQmRgZWBso?utm_source=unistarter&utm_medium=referral';
      credit.textContent = 'Photo: Pierre-Alain Picard / Unsplash';
      credit.target = '_blank';
      credit.rel = 'noopener noreferrer';
      const image = document.createElement('img');
      image.className = 'winter-image';
      image.alt = ''; // Die vorhandene Motivflaeche hat bereits role="img" und aria-label.
      image.setAttribute('aria-hidden', 'true');
      image.width = 1600;
      image.height = 1067;
      image.decoding = 'async';
      image.loading = 'eager';
      image.fetchPriority = 'high';
      image.addEventListener('load', () => {
        scene.classList.add('winter-image-ready');
        // Der Quellenlink steht ausserhalb der vorhandenen role="img"-Flaeche.
        scene.insertAdjacentElement('afterend', credit);
      }, { once: true });
      image.addEventListener('error', () => image.remove(), { once: true });
      image.sizes = '(min-width: 1280px) 643px, (min-width: 1024px) 50vw, calc(100vw - 32px)';
      image.srcset = [640, 960, 1600, 2400]
        .map(width => `${photoUrl(width)} ${width}w`)
        .join(', ');
      image.src = photoUrl(1600);
      scene.prepend(image);
    }

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let snow = null;

    function syncSnow() {
      if (reducedMotion.matches) {
        if (snow) snow.remove();
        snow = null;
        return;
      }
      if (snow || document.getElementById('winter-snow')) return;

      snow = document.createElement('div');
      snow.id = 'winter-snow';
      snow.className = 'winter-snow';
      snow.setAttribute('aria-hidden', 'true');
      const flakes = document.createDocumentFragment();
      // Feste Anzahl statt Timer: keine wachsende DOM-Liste, weniger Flocken mobil.
      const count = window.matchMedia('(max-width: 640px)').matches ? 14 : 26;
      for (let i = 0; i < count; i += 1) {
        const flake = document.createElement('span');
        const duration = 18 + Math.random() * 14;
        flake.className = 'winter-flake';
        flake.textContent = '\u2744';
        flake.style.left = `${2 + Math.random() * 96}%`;
        flake.style.fontSize = `${10 + Math.random() * 8}px`;
        flake.style.opacity = String(.16 + Math.random() * .16);
        flake.style.animationDuration = `${duration}s`;
        flake.style.animationDelay = `${-Math.random() * duration}s`;
        flake.style.setProperty('--winter-drift', `${Math.random() * 64 - 32}px`);
        flakes.append(flake);
      }
      snow.append(flakes);
      snow.classList.toggle('winter-snow-paused', document.hidden);
      document.body.prepend(snow);
    }

    reducedMotion.addEventListener('change', syncSnow);
    document.addEventListener('visibilitychange', () => {
      if (snow) snow.classList.toggle('winter-snow-paused', document.hidden);
    });
    syncSnow();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initWinterEffects, { once: true });
  } else {
    initWinterEffects();
  }
})();
/* --- ENDE WINTER-EFFEKTE --- */
