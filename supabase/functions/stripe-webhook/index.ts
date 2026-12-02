import Stripe from 'https://esm.sh/stripe@14.25.0?target=denonext';
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

Deno.serve(async (req) => {
  const stripe = new Stripe(Deno.env.get('STRIPE_SECRET_KEY')!, { apiVersion: '2024-06-20' });
  const signature = req.headers.get('stripe-signature');
  if (!signature) return new Response('Missing signature', { status: 400 });
  try {
    const event = await stripe.webhooks.constructEventAsync(await req.text(), signature, Deno.env.get('STRIPE_WEBHOOK_SECRET')!);
    const supabase = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!);
    const session = event.data.object as Stripe.Checkout.Session;
    if (['checkout.session.completed', 'checkout.session.async_payment_succeeded'].includes(event.type) &&
        session.payment_status === 'paid' && session.metadata?.order_id) {
      const { error } = await supabase.from('orders').update({ status: 'paid', payment_live: event.livemode, stripe_payment_intent_id: String(session.payment_intent || ''), paid_at: new Date(event.created * 1000).toISOString() })
        .eq('id', session.metadata.order_id).eq('stripe_checkout_session_id', session.id);
      if (error) throw error;
    }
    if (event.type === 'checkout.session.expired' && session.metadata?.order_id) {
      const { error } = await supabase.from('orders').update({ status: 'cancelled' }).eq('id', session.metadata.order_id).eq('status', 'pending');
      if (error) throw error;
    }
    if (event.type === 'checkout.session.async_payment_failed' && session.metadata?.order_id) {
      const { error } = await supabase.from('orders').update({ status: 'failed' }).eq('id', session.metadata.order_id).eq('status', 'pending');
      if (error) throw error;
    }
    return new Response('ok');
  } catch (error) { console.error(error); return new Response('Invalid webhook', { status: 400 }); }
});
