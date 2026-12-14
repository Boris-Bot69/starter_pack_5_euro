/* --- START ITEM-BILDER: Unsplash-MCP, beide Sprachen und Kollektionen --- */
(() => {
  'use strict';

  // Sichtgepruefte Beispielbilder; Produktdaten und Preise bleiben im Katalog.
  const photos = {
  "glasses": {
    "id": "E2XGRnqfHdQ",
    "url": "https://images.unsplash.com/photo-1643114451704-8f44b1d1a681",
    "source": "https://unsplash.com/photos/E2XGRnqfHdQ",
    "author": "engin akyurt"
  },
  "winter_jacket": {
    "id": "87m1_NfKld4",
    "url": "https://images.unsplash.com/photo-1678884399113-0a2b079a31f5",
    "source": "https://unsplash.com/photos/87m1_NfKld4",
    "author": "Reynier Carl"
  },
  "scarf": {
    "id": "uYF7pziBO8Y",
    "url": "https://images.unsplash.com/photo-1485527691629-8e370684924c?ixid=M3wxMTUxMTQ1fDB8MXxzZWFyY2h8MXx8a25pdCUyMHNjYXJmfGVufDB8fHx8MTc5NjIyNzAyMXww&ixlib=rb-4.1.0",
    "source": "https://unsplash.com/photos/uYF7pziBO8Y",
    "author": "Karen Cantú Q"
  },
  "beanie": {
    "id": "y7NBxZuL-_w",
    "url": "https://images.unsplash.com/photo-1544967919-44c1ef2f9e7a?ixid=M3wxMTUxMTQ1fDB8MXxzZWFyY2h8MXx8a25pdCUyMGJlYW5pZXxlbnwwfHx8fDE3OTYyMjcwMjF8MA&ixlib=rb-4.1.0",
    "source": "https://unsplash.com/photos/y7NBxZuL-_w",
    "author": "la crafter"
  },
  "gloves": {
    "id": "PCw9W3FoJUo",
    "url": "https://images.unsplash.com/photo-1733652220367-367b63bd68fb?ixid=M3wxMTUxMTQ1fDB8MXxzZWFyY2h8Mnx8d29vbCUyMGdsb3Zlc3xlbnwwfHx8fDE3OTYyMjcwMjF8MA&ixlib=rb-4.1.0",
    "source": "https://unsplash.com/photos/PCw9W3FoJUo",
    "author": "G"
  },
  "thermals": {
    "id": "A7f7XRKgUWc",
    "url": "https://images.unsplash.com/photo-1618354691551-44de113f0164?ixid=M3wxMTUxMTQ1fDB8MXxzZWFyY2h8Mnx8bG9uZyUyMHNsZWV2ZSUyMHNoaXJ0fGVufDB8fHx8MTc5NjIyNzAyMnww&ixlib=rb-4.1.0",
    "source": "https://unsplash.com/photos/A7f7XRKgUWc",
    "author": "Ryan Hoffman"
  },
  "bottle": {
    "id": "reEySFadyJQ",
    "url": "https://images.unsplash.com/photo-1602143407151-7111542de6e8?ixid=M3wxMTUxMTQ1fDB8MXxzZWFyY2h8MXx8cmV1c2FibGUlMjB3YXRlciUyMGJvdHRsZXxlbnwwfHx8fDE3OTYyMjcwMjJ8MA&ixlib=rb-4.1.0",
    "source": "https://unsplash.com/photos/reEySFadyJQ",
    "author": "Joan Tran"
  },
  "thermos": {
    "id": "b1Z4Um349nI",
    "url": "https://images.unsplash.com/photo-1591345299642-13726d9c80c1?ixid=M3wxMTUxMTQ1fDB8MXxzZWFyY2h8MXx8dGhlcm1vcyUyMGZsYXNrfGVufDB8fHx8MTc5NjIyNzAyMnww&ixlib=rb-4.1.0",
    "source": "https://unsplash.com/photos/b1Z4Um349nI",
    "author": "Chandan Chaurasia"
  },
  "mugs": {
    "id": "u_jt9A7FADk",
    "url": "https://images.unsplash.com/photo-1590422749897-47036da0b0ff?ixid=M3wxMTUxMTQ1fDB8MXxzZWFyY2h8MXx8Y2VyYW1pYyUyMGNvZmZlZSUyMG11Z3N8ZW58MHx8fHwxNzk2MjI3MDIyfDA&ixlib=rb-4.1.0",
    "source": "https://unsplash.com/photos/u_jt9A7FADk",
    "author": "Diana Light"
  },
  "blanket": {
    "id": "WB7wXI8S0SE",
    "url": "https://images.unsplash.com/photo-1734553529922-bc020a21643b?ixid=M3wxMTUxMTQ1fDB8MXxzZWFyY2h8MXx8Zm9sZGVkJTIwd29vbCUyMGJsYW5rZXR8ZW58MHx8fHwxNzk2MjI3MDIyfDA&ixlib=rb-4.1.0",
    "source": "https://unsplash.com/photos/WB7wXI8S0SE",
    "author": "Artur Ament"
  },
  "lamp": {
    "id": "3A4XZUopCJA",
    "url": "https://images.unsplash.com/photo-1519219788971-8d9797e0928e?ixid=M3wxMTUxMTQ1fDB8MXxzZWFyY2h8MXx8ZGVzayUyMGxhbXAlMjBpbnRlcmlvcnxlbnwwfHx8fDE3OTYyMjcwMjJ8MA&ixlib=rb-4.1.0",
    "source": "https://unsplash.com/photos/3A4XZUopCJA",
    "author": "Andrej Lišakov"
  },
  "bike_lights": {
    "id": "t5VZKeveQwI",
    "url": "https://images.unsplash.com/photo-1556316384-12c35d30afa4?ixid=M3wxMTUxMTQ1fDB8MXxzZWFyY2h8Mnx8YmljeWNsZSUyMGxpZ2h0fGVufDB8fHx8MTc5NjIyNzAyM3ww&ixlib=rb-4.1.0",
    "source": "https://unsplash.com/photos/t5VZKeveQwI",
    "author": "Thomas Jarrand"
  },
  "normal_sheets": {
    "id": "gVKmonDbotU",
    "url": "https://images.unsplash.com/photo-1617325247661-675ab4b64ae2?ixid=M3wxMTUxMTQ1fDB8MXxzZWFyY2h8Mnx8bGluZW4lMjBiZWRkaW5nfGVufDB8fHx8MTc5NjIyNzAyM3ww&ixlib=rb-4.1.0",
    "source": "https://unsplash.com/photos/gVKmonDbotU",
    "author": "Deconovo"
  },
  "normal_pillow": {
    "id": "zTY9OwAfOrg",
    "url": "https://images.unsplash.com/photo-1629949009765-40fc74c9ec21?ixid=M3wxMTUxMTQ1fDB8MXxzZWFyY2h8MXx8d2hpdGUlMjBwaWxsb3d8ZW58MHx8fHwxNzk2MjI3MDIzfDA&ixlib=rb-4.1.0",
    "source": "https://unsplash.com/photos/zTY9OwAfOrg",
    "author": "Mediamodifier"
  },
  "normal_blanket": {
    "id": "56pMIREBAcg",
    "url": "https://images.unsplash.com/photo-1547104442-044448b73426?ixid=M3wxMTUxMTQ1fDB8MXxzZWFyY2h8Mnx8d2hpdGUlMjBkdXZldHxlbnwwfHx8fDE3OTYyMjcwMjN8MA&ixlib=rb-4.1.0",
    "source": "https://unsplash.com/photos/56pMIREBAcg",
    "author": "Sincerely Media"
  },
  "normal_towel": {
    "id": "46g2RzaaxJ0",
    "url": "https://images.unsplash.com/photo-1638232928539-6e91c47ddec5?ixid=M3wxMTUxMTQ1fDB8MXxzZWFyY2h8M3x8Zm9sZGVkJTIwdG93ZWxzfGVufDB8fHx8MTc5NjIyNzAyM3ww&ixlib=rb-4.1.0",
    "source": "https://unsplash.com/photos/46g2RzaaxJ0",
    "author": "MADEINEGYPT.CA"
  },
  "normal_plate": {
    "id": "Vrztewqmi4Q",
    "url": "https://images.unsplash.com/photo-1571987530791-58e3e7744d99?ixid=M3wxMTUxMTQ1fDB8MXxzZWFyY2h8MXx8Y2VyYW1pYyUyMGJvd2xzJTIwcGxhdGVzfGVufDB8fHx8MTc5NjIyNzAyM3ww&ixlib=rb-4.1.0",
    "source": "https://unsplash.com/photos/Vrztewqmi4Q",
    "author": "Callum Shaw"
  },
  "normal_cutlery": {
    "id": "8qYgemjI-UY",
    "url": "https://images.unsplash.com/photo-1607637508318-d22cfb4299d4?ixid=M3wxMTUxMTQ1fDB8MXxzZWFyY2h8MXx8Y3V0bGVyeSUyMGZvcmslMjBzcG9vbnxlbnwwfHx8fDE3OTYyMjcwMjR8MA&ixlib=rb-4.1.0",
    "source": "https://unsplash.com/photos/8qYgemjI-UY",
    "author": "Erik Mclean"
  },
  "normal_pot": {
    "id": "cQzcaPBydOg",
    "url": "https://images.unsplash.com/photo-1769526518601-1c6b3e4335c1?ixid=M3wxMTUxMTQ1fDB8MXxzZWFyY2h8M3x8Y29va2luZyUyMHBvdHxlbnwwfHx8fDE3OTYyMjcwMjR8MA&ixlib=rb-4.1.0",
    "source": "https://unsplash.com/photos/cQzcaPBydOg",
    "author": "matsushita kouki"
  },
  "normal_pan": {
    "id": "Mv3JygH8eXQ",
    "url": "https://images.unsplash.com/photo-1592156328697-079f6ee0cfa5?ixid=M3wxMTUxMTQ1fDB8MXxzZWFyY2h8Mnx8ZnJ5aW5nJTIwcGFufGVufDB8fHx8MTc5NjIyNzAyNHww&ixlib=rb-4.1.0",
    "source": "https://unsplash.com/photos/Mv3JygH8eXQ",
    "author": "Cooker King"
  },
  "normal_hygiene_kit": {
    "id": "eC06lZsnfu0",
    "url": "https://images.unsplash.com/photo-1764909262009-3dcd5691185c?ixid=M3wxMTUxMTQ1fDB8MXxzZWFyY2h8MXx8dG9pbGV0cmllcyUyMHRvb3RoYnJ1c2h8ZW58MHx8fHwxNzk2MjI3MDI0fDA&ixlib=rb-4.1.0",
    "source": "https://unsplash.com/photos/eC06lZsnfu0",
    "author": "Rachel Beck"
  },
  "normal_laundry": {
    "id": "6NTn09gSgfE",
    "url": "https://images.unsplash.com/photo-1782292016926-849449fd171d?ixid=M3wxMTUxMTQ1fDB8MXxzZWFyY2h8M3x8bGF1bmRyeSUyMGRldGVyZ2VudHxlbnwwfHx8fDE3OTYyMjcwMjR8MA&ixlib=rb-4.1.0",
    "source": "https://unsplash.com/photos/6NTn09gSgfE",
    "author": "ghassen dami"
  },
  "normal_cleaning": {
    "id": "uooMllXe6gE",
    "url": "https://images.unsplash.com/photo-1528740561666-dc2479dc08ab?ixid=M3wxMTUxMTQ1fDB8MXxzZWFyY2h8M3x8Y2xlYW5pbmclMjBzcHJheSUyMGJvdHRsZXxlbnwwfHx8fDE3OTYyMjcwMjR8MA&ixlib=rb-4.1.0",
    "source": "https://unsplash.com/photos/uooMllXe6gE",
    "author": "Daiga Ellaby"
  },
  "normal_adapter": {
    "id": "tzfD-clzUTU",
    "url": "https://images.unsplash.com/photo-1586254116648-d33e0fada133?ixid=M3wxMTUxMTQ1fDB8MXxzZWFyY2h8M3x8ZXVyb3BlYW4lMjBwb3dlciUyMHBsdWd8ZW58MHx8fHwxNzk2MjI3MDI1fDA&ixlib=rb-4.1.0",
    "source": "https://unsplash.com/photos/tzfD-clzUTU",
    "author": "Markus Winkler"
  },
  "normal_bag": {
    "id": "1Pgq9ZpIatI",
    "url": "https://images.unsplash.com/photo-1544816155-12df9643f363?ixid=M3wxMTUxMTQ1fDB8MXxzZWFyY2h8Mnx8Y2FudmFzJTIwdG90ZSUyMGJhZ3xlbnwwfHx8fDE3OTYyMjcwMjV8MA&ixlib=rb-4.1.0",
    "source": "https://unsplash.com/photos/1Pgq9ZpIatI",
    "author": "Kelly Sikkema"
  },
  "mystery": {
    "id": "f94JPVrDbnY",
    "url": "https://images.unsplash.com/photo-1513201099705-a9746e1e201f?ixid=M3wxMTUxMTQ1fDB8MXxzZWFyY2h8Mnx8d3JhcHBlZCUyMGdpZnQlMjBib3h8ZW58MHx8fHwxNzk2MjI3MDI1fDA&ixlib=rb-4.1.0",
    "source": "https://unsplash.com/photos/f94JPVrDbnY",
    "author": "Jess Bailey"
  }
};

  function imageUrl(photo, width) {
    const url = new URL(photo.url);
    Object.entries({ auto: 'format', fit: 'crop', crop: 'entropy', w: width, h: width, q: 80 })
      .forEach(([key, value]) => url.searchParams.set(key, String(value)));
    return url.href;
  }

  function initItemPhotos() {
    const container = document.getElementById('catalog-container');
    const collection = window.UNISTARTER_COLLECTIONS?.[document.documentElement.dataset.season];
    if (!container || !collection) return;
    const items = collection.flatMap(category => category.items);
    const photoFor = id => photos[id === 'normal_bottle' ? 'bottle' : id];

    function addPhotos() {
      const used = new Map();
      for (const item of items) {
        const candidates = item.mystery
          ? [photos.mystery]
          : item.contents ? item.contents.slice(0, 4).map(photoFor) : [photoFor(item.id)];
        const itemPhotos = candidates.filter(Boolean);
        itemPhotos.forEach(photo => used.set(photo.id, photo));
        const card = document.getElementById('item-' + item.id);
        const slot = card?.querySelector(':scope > .flex.items-start > .flex-shrink-0');
        if (!slot || !itemPhotos.length || slot.classList.contains('item-photo-slot')) continue;

        // Bestehende Layout-Klassen und das Lucide-Icon als Rueckfall erhalten.
        slot.classList.add('item-photo-slot');
        slot.setAttribute('aria-hidden', 'true');
        const grid = document.createElement('div');
        grid.className = 'item-photo-grid item-photo-grid-' + itemPhotos.length;
        let loaded = 0;
        itemPhotos.forEach((photo, index) => {
          const cell = document.createElement('div');
          cell.className = 'item-photo-cell';
          const image = document.createElement('img');
          image.className = 'item-photo';
          image.alt = ''; // Der vorhandene Artikeltext benennt das Bild bereits.
          image.width = 160;
          image.height = 160;
          image.loading = 'lazy';
          image.decoding = 'async';
          image.fetchPriority = 'low';
          image.addEventListener('load', () => {
            image.classList.add('item-photo-loaded');
            loaded += 1;
            if (loaded === itemPhotos.length) slot.classList.add('item-photo-ready');
          }, { once: true });
          image.addEventListener('error', () => image.remove(), { once: true });
          image.sizes = itemPhotos.length === 1 || (itemPhotos.length === 3 && index === 2) ? '72px' : '36px';
          image.srcset = [80, 160, 240].map(width => `${imageUrl(photo, width)} ${width}w`).join(', ');
          image.src = imageUrl(photo, 160);
          cell.append(image);
          grid.append(cell);
        });
        slot.prepend(grid);
      }

      // Quellenlinks ausserhalb der klickbaren Artikelkarten, kompakt aufklappbar.
      if (used.size && !document.getElementById('item-photo-credits')) {
        const credits = document.createElement('details');
        credits.id = 'item-photo-credits';
        credits.className = 'item-photo-credits';
        const summary = document.createElement('summary');
        summary.textContent = document.documentElement.lang === 'en'
          ? 'Illustrative photos & credits' : 'Bildbeispiele & Fotoquellen';
        const links = document.createElement('div');
        links.className = 'item-photo-credit-list';
        for (const photo of used.values()) {
          const link = document.createElement('a');
          link.textContent = photo.author + ' / Unsplash';
          link.href = photo.source + '?utm_source=unistarter&utm_medium=referral';
          link.target = '_blank';
          link.rel = 'noopener noreferrer';
          links.append(link);
        }
        credits.append(summary, links);
        container.append(credits);
      }
    }

    addPhotos();
    // Erneutes Rendern des bestehenden Katalogs darf Bilder nicht verlieren.
    new MutationObserver(addPhotos).observe(container, { childList: true });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initItemPhotos, { once: true });
  } else {
    initItemPhotos();
  }
})();
/* --- ENDE ITEM-BILDER --- */
