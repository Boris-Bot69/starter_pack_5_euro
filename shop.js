// December–February defaults to winter; links allow browsing either collection.
const requestedSeason = new URLSearchParams(window.location.search).get('season');
const month = new Date().getMonth();
const SHOP_SEASON = ['winter', 'normal'].includes(requestedSeason)
  ? requestedSeason : (month === 11 || month < 2 ? 'winter' : 'normal');
document.documentElement.dataset.season = SHOP_SEASON;

function getSeasonCatalog(language) {
  return window.UNISTARTER_COLLECTIONS[SHOP_SEASON].map(category => ({
    ...category,
    category: language === 'en' ? category.enCategory : category.category,
    sub: category.enSub,
    items: category.items.map(item => language === 'en'
      ? { ...item, name: item.en, de: item.name } : { ...item }),
  }));
}

function packDescription(item) {
  const english = document.documentElement.lang === 'en';
  if (item.mystery) return english
    ? '3 surprise items from this collection. Exact contents revealed on delivery. No sized clothing. €15 per box.'
    : '3 Überraschungsartikel aus dieser Kollektion. Inhalt wird bei Lieferung enthüllt. Keine Kleidung mit Größenwahl. 15 € pro Box.';
  const items = getSeasonCatalog(document.documentElement.lang).flatMap(c => c.items);
  return (english ? 'Inside: ' : 'Enthalten: ') + item.contents.map(id => items.find(i => i.id === id).name).join(' + ');
}

function applySeasonCopy() {
  const english = document.documentElement.lang === 'en';
  document.querySelectorAll('[data-season-link]').forEach(link => {
    if (link.dataset.seasonLink === SHOP_SEASON) link.setAttribute('aria-current', 'page');
  });
  const languageLink = document.querySelector('nav a[href="en.html"], nav a[href="index.html"]');
  if (languageLink) languageLink.href += '?season=' + SHOP_SEASON;
  const hero = document.querySelector('.hero-glow');
  const h1 = hero.querySelector('h1');
  const paragraphs = hero.querySelectorAll(':scope > div > div:first-child > p');
  const badge = hero.querySelector('.inline-flex');
  const tile = hero.querySelector('.hero-tile');
  const stats = hero.querySelector('.grid.grid-cols-3');
  stats.children[0].firstElementChild.textContent = '3 + 1';
  stats.children[0].lastElementChild.textContent = english ? 'packs + mystery box' : 'Packs + Mystery Box';
  stats.children[1].firstElementChild.textContent = '15 €';
  stats.children[1].lastElementChild.textContent = english ? 'mystery box' : 'Mystery Box';
  const year = new Date().getFullYear();
  hero.querySelector('.winter-caption').textContent = (SHOP_SEASON === 'winter' ? 'WINTER / ' : 'WELCOME HOME / ') + year;
  if (SHOP_SEASON === 'normal') {
    h1.textContent = english ? 'Your new place. Your fresh start.' : 'Dein neues Zuhause. Dein guter Start.';
    badge.textContent = english ? 'Everyday collection · Erlangen & Nürnberg' : 'Alltagskollektion · Erlangen & Nürnberg';
    paragraphs[0].textContent = english ? 'Settle in with ready-made starter packs for your room, kitchen and everyday routine. Or let a mystery box surprise you.' : 'Komm an mit fertigen Starter-Packs für Zimmer, Küche und Alltag. Oder lass dich von einer Mystery Box überraschen.';
    paragraphs[1].textContent = english ? 'See every item inside our packs. Choose your essentials and make yourself at home.' : 'Alle Pack-Inhalte auf einen Blick. Wähle deine Essentials und fühl dich zu Hause.';
    tile.querySelector('.font-bold').textContent = 'Soft Landing';
    tile.querySelector('.mt-3 span').textContent = english ? 'Sheets + pillow + duvet + towels · €25.50' : 'Bettwäsche + Kissen + Bettdecke + Handtücher · 25,50 €';
    hero.querySelector('[role="img"]').setAttribute('aria-label', english ? 'A welcoming room' : 'Ein gemütliches Zimmer');
  } else {
    tile.querySelector('.font-bold').textContent = 'Cozy Cabin';
    tile.querySelector('.mt-3 span').textContent = english ? 'Blanket + thermos + mugs · €25' : 'Decke + Thermoskanne + Tassen · 25 €';
  }
  const steps = document.querySelectorAll('#how h3');
  steps[0].textContent = english ? 'Pick a pack or build your own' : 'Pack wählen oder selbst zusammenstellen';
  steps[0].nextElementSibling.textContent = english ? 'Choose one of three starter packs with listed contents, a mystery box, or individual essentials.' : 'Wähle eines von drei Packs mit sichtbarem Inhalt, eine Mystery Box oder einzelne Essentials.';
  steps[1].textContent = english ? 'Review your order' : 'Bestellung prüfen';
  steps[1].nextElementSibling.textContent = english ? 'See your selected packs, contents and total before payment.' : 'Prüfe deine Packs, Inhalte und den Gesamtpreis vor der Zahlung.';
}

let paymentFeedLoading = false;
async function renderPaymentFeed() {
  if (paymentFeedLoading) return;
  paymentFeedLoading = true;
  const feed = document.getElementById('order-feed');
  const english = document.documentElement.lang === 'en';
  try {
    const config = window.UNISTARTER_SUPABASE;
    if (!config?.paymentsFunctionUrl) throw new Error('Not configured');
    const response = await fetch(config.paymentsFunctionUrl, { headers: { apikey: config.anonKey }, cache: 'no-store' });
    if (!response.ok) throw new Error('Feed unavailable');
    const result = await response.json();
    if (!Array.isArray(result.payments)) throw new Error('Invalid response');
    feed.replaceChildren();
    if (!result.payments.length) {
      feed.textContent = english ? 'No confirmed payments yet. Paid orders will appear here.' : 'Noch keine bestätigten Zahlungen. Bezahlte Bestellungen erscheinen hier.';
    }
    const products = Object.values(window.UNISTARTER_COLLECTIONS).flatMap(c => c.flatMap(g => g.items));
    for (const payment of result.payments) {
      const card = document.createElement('div');
      card.className = 'bg-slate-800 border border-slate-700 rounded-2xl p-5';
      const title = document.createElement('p');
      title.className = 'font-semibold';
      title.textContent = (english ? 'Payment confirmed · ' : 'Zahlung bestätigt · ') + new Intl.NumberFormat(english ? 'en-IE' : 'de-DE', { style: 'currency', currency: 'EUR' }).format(payment.total);
      const contents = document.createElement('p');
      contents.className = 'text-sm text-slate-500 mt-2';
      contents.textContent = payment.itemIds.map(id => {
        const item = products.find(i => i.id === id);
        return item ? (english ? item.en : item.name) : (english ? 'Starter essentials' : 'Starter-Essentials');
      }).join(' + ');
      card.append(title, contents);
      feed.append(card);
    }
  } catch {
    // Never substitute demo payments or a local checkout for payment confirmation.
    feed.replaceChildren();
    feed.textContent = english ? 'Confirmed payments are currently unavailable. Please check again later.' : 'Bestätigte Zahlungen sind gerade nicht verfügbar. Bitte schau später wieder vorbei.';
  } finally { paymentFeedLoading = false; }
}
