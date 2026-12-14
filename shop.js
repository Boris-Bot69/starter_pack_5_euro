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
    sub: language === 'en' ? category.enSub : category.de,
    items: category.items.map(item => language === 'en'
      ? { ...item, name: item.en, de: item.name, description: item.enDescription } : { ...item }),
  }));
}

function packDescription(item) {
  const english = document.documentElement.lang === 'en';
  if (item.mystery) return english
    ? '3 surprise items. Exact contents revealed on delivery. No sized clothing. €15 per box.'
    : '3 Überraschungsartikel. Inhalt wird bei Lieferung enthüllt. Keine Kleidung mit Größenwahl. 15 € pro Box.';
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
  const items = getSeasonCatalog(document.documentElement.lang).flatMap(category => category.items);
  const essentials = items.filter(item => !item.mystery);
  const glasses = items.find(item => item.id === 'glasses');
  const jacket = items.find(item => item.id === 'winter_jacket');
  const mystery = items.find(item => item.mystery);
  const currency = new Intl.NumberFormat(english ? 'en-IE' : 'de-DE', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 });
  stats.children[0].firstElementChild.textContent = String(essentials.length);
  stats.children[0].lastElementChild.textContent = english ? 'essentials + mystery box' : 'Artikel + Mystery Box';
  stats.children[1].firstElementChild.textContent = currency.format(Math.min(...essentials.map(item => item.price)));
  stats.children[1].lastElementChild.textContent = english ? 'essentials from' : 'Artikel ab';
  const year = new Date().getFullYear();
  hero.querySelector('.winter-caption').textContent = (SHOP_SEASON === 'winter' ? 'WINTER / ' : 'WELCOME HOME / ') + year;
  h1.textContent = english ? 'Drinking glasses & winter jackets. Small prices.' : 'Gläser & Winterjacken. Für kleines Geld.';
  badge.textContent = english ? 'Our first essentials · Erlangen & Nürnberg' : 'Unsere ersten Artikel · Erlangen & Nürnberg';
  paragraphs[0].textContent = english ? 'Start with drinking glasses and a winter jacket at small prices. Or let our mystery box surprise you.' : 'Zum Start gibt es Gläser und Winterjacken zu kleinen Preisen. Oder lass dich von unserer Mystery Box überraschen.';
  paragraphs[1].textContent = english
    ? `Drinking glasses (set of 2) for ${currency.format(glasses.price)} · Winter jacket for ${currency.format(jacket.price)} · Mystery box for ${currency.format(mystery.price)}.`
    : `Gläser-Set (2 Stück) für ${currency.format(glasses.price)} · Winterjacke für ${currency.format(jacket.price)} · Mystery Box für ${currency.format(mystery.price)}.`;
  tile.querySelector('.font-bold').textContent = english ? 'Drinking glasses + winter jacket' : 'Gläser-Set + Winterjacke';
  tile.querySelector('.mt-3 span').textContent = (english ? 'Together ' : 'Zusammen ') + currency.format(essentials.reduce((total, item) => total + item.price, 0));
  hero.querySelector('[role="img"]').setAttribute('aria-label', english ? 'Winter inspiration for your first essentials' : 'Winter-Inspiration für deine ersten Artikel');
  const steps = document.querySelectorAll('#how h3');
  steps[0].textContent = english ? 'Choose your essentials' : 'Artikel auswählen';
  steps[0].nextElementSibling.textContent = english ? 'Choose drinking glasses, a winter jacket or our mystery box. Combine what you need.' : 'Wähle Gläser, eine Winterjacke oder unsere Mystery Box. Kombiniere, was du brauchst.';
  steps[1].textContent = english ? 'Review your order' : 'Bestellung prüfen';
  steps[1].nextElementSibling.textContent = english ? 'Check your selected items and total before payment.' : 'Prüfe deine ausgewählten Artikel und den Gesamtpreis vor der Zahlung.';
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
