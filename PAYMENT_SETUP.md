# Stripe + Supabase Einrichtung

## 1. Supabase-Datenbank

Den Inhalt von `supabase/schema.sql` im Supabase SQL Editor ausführen.

## 2. Supabase CLI und Secrets

Im Projektverzeichnis:

```text
supabase login
supabase link --project-ref clymzwmrbopzinkslfdu
supabase secrets set STRIPE_SECRET_KEY=sk_test_... STRIPE_WEBHOOK_SECRET=whsec_...
supabase functions deploy create-checkout-session
supabase functions deploy stripe-webhook --no-verify-jwt
supabase functions deploy recent-payments --no-verify-jwt
```

`SUPABASE_SERVICE_ROLE_KEY` ist in Supabase Edge Functions normalerweise bereits als internes Secret verfügbar. Falls nicht, im Dashboard unter Edge Functions/Secrets ergänzen. Dieser Schlüssel darf niemals in `supabase-config.js` oder GitHub landen.

## 3. Stripe Webhook

In Stripe einen Webhook anlegen:

`https://clymzwmrbopzinkslfdu.supabase.co/functions/v1/stripe-webhook`

Mindestens diese Ereignisse auswählen:

- `checkout.session.completed`
- `checkout.session.expired`
- `checkout.session.async_payment_succeeded`
- `checkout.session.async_payment_failed`

Das angezeigte Webhook Secret als `STRIPE_WEBHOOK_SECRET` hinterlegen. Für den Testbetrieb `sk_test_...` verwenden; vor dem Livegang auf Live-Schlüssel wechseln.

## 4. Frontend

In `supabase-config.js` den öffentlichen Supabase-Anon-Key eintragen. Der Anon-Key darf im Frontend stehen; Service-Role- und Stripe-Secret-Keys dürfen dort nicht stehen.

Danach `index.html`, `en.html` und `supabase-config.js` zu GitHub Pages pushen. Eine Zahlung wird erst nach dem Stripe-Webhook als `paid` gespeichert.

Auch `catalog-data.js` und `shop.js` veröffentlichen. Nach Änderungen am Katalog
`node scripts/sync-catalog.js` ausführen und die Checkout-Funktion sowie
`recent-payments` erneut deployen. Beide Sprachversionen verwenden denselben Katalog.

Die Website wählt von Dezember bis Februar automatisch die Winterkollektion.
Mit `?season=normal` oder `?season=winter` können beide Kollektionen angezeigt werden.
Beide Ansichten bieten zum Start ausschließlich ein Gläser-Set (2 Stück) für 2 €
und eine Winterjacke für 5 € sowie die bestehende Mystery Box für 15 €.
Weitere Einzelartikel und fertige Packs können nicht mehr bestellt werden.
Die bisherigen Mystery-Box-Pools bleiben erhalten; ihre Artikel sind nicht einzeln
bestellbar. Eine Mystery Box enthält drei
unterschiedliche, serverseitig ausgewählte Artikel ohne Größenwahl; ihr Inhalt wird
nur für die private Abwicklung gespeichert und nicht öffentlich angezeigt.

Das SQL-Schema erneut ausführen, damit `payment_live` bei bestehenden Tabellen
ergänzt wird. Die öffentliche Funktion gibt nur Artikel-IDs und Beträge von
bestätigten Live-Zahlungen zurück. Testzahlungen, offene Checkouts und persönliche
Daten erscheinen nicht im Feed. Bestehende Zahlungen werden nicht automatisch als
Live-Zahlungen klassifiziert. Ohne Deployment zeigt die Website einen ehrlichen
Hinweis, dass die Zahlungsübersicht nicht verfügbar ist.
