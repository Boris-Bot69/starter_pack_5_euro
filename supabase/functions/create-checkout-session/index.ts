import { resolveOrder } from '../_shared/resolve-order.ts';
import Stripe from 'https://esm.sh/stripe@14.25.0?target=denonext';
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const cors = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};


const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status, headers: { ...cors, 'Content-Type': 'application/json' } });

function checkoutReturnBase(origin: string | null) {
  const storefront = 'https://boris-bot69.github.io/starter_pack_5_euro/';
  try {
    const url = new URL(origin || '');
    if (!['https:', 'http:'].includes(url.protocol)) return storefront;
    // GitHub Pages serves this shop under a repository path.
    if (url.origin === new URL(storefront).origin) return storefront;
    return `${url.origin}/`;
  } catch {
    // file:// pages send the literal Origin: null, which Stripe cannot use.
    return storefront;
  }
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: cors });
  if (req.method !== 'POST') return json({ error: 'Method not allowed' }, 405);

  try {
    const body = await req.json();
    const { customer, itemIds } = body;
    if (!customer?.name || !customer?.email || !customer?.arrival || !Array.isArray(itemIds) || itemIds.length === 0) {
      return json({ error: 'Ungültige Bestelldaten.' }, 400);
    }

    let items;
    try { items = resolveOrder(itemIds); } catch { return json({ error: 'Invalid items' }, 400); }
    const subtotal = Math.round(items.reduce((sum, item) => sum + item.price, 0) * 100) / 100;
    const discount = 0;
    const total = Math.round((subtotal - discount) * 100) / 100;
    if (total <= 0) return json({ error: 'Kostenlose Bestellungen benötigen keinen Zahlungsabschluss.' }, 400);

    const supabase = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!);
    const clientOrderId = `US-${crypto.randomUUID().slice(0, 8).toUpperCase()}`;
    const { data: order, error: orderError } = await supabase.from('orders').insert({
      client_order_id: clientOrderId, name: customer.name, email: customer.email,
      customer_type: 'Customer', arrival_date: customer.arrival, address: customer.address || null,
      items, subtotal, discount, total,
    }).select('id').single();
    if (orderError) throw orderError;

    const stripe = new Stripe(Deno.env.get('STRIPE_SECRET_KEY')!, { apiVersion: '2024-06-20' });
    const returnBase = checkoutReturnBase(req.headers.get('origin'));
    const session = await stripe.checkout.sessions.create({
      mode: 'payment', customer_email: customer.email,
      line_items: items.map(item => ({ price_data: { currency: 'eur', product_data: { name: item.name }, unit_amount: Math.round(item.price * 100) }, quantity: 1 })),
      metadata: { order_id: order.id, client_order_id: clientOrderId },
      success_url: `${returnBase}?payment=success&order=${clientOrderId}`,
      cancel_url: `${returnBase}?payment=cancelled`,
    });
    await supabase.from('orders').update({ stripe_checkout_session_id: session.id }).eq('id', order.id);
    return json({ url: session.url });
  } catch (error) {
    console.error(error);
    return json({ error: 'Zahlung konnte nicht gestartet werden.' }, 500);
  }
});
