import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';
import { catalog } from '../_shared/catalog.ts';

const headers = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'apikey, authorization, content-type',
  'Access-Control-Allow-Methods': 'GET, OPTIONS',
  'Content-Type': 'application/json',
  'Cache-Control': 'no-store',
};

Deno.serve(async (request) => {
  if (request.method === 'OPTIONS') return new Response('ok', { headers });
  if (request.method !== 'GET') return new Response('{}', { status: 405, headers });
  try {
    const supabase = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!);
    const { data, error } = await supabase.from('orders')
      .select('items,total,paid_at').eq('status', 'paid').eq('payment_live', true)
      .not('paid_at', 'is', null).order('paid_at', { ascending: false }).limit(6);
    if (error) throw error;
    // Explicit allowlist: never return customer details, order identifiers,
    // Stripe identifiers or the private mystery-box contents.
    const payments = (data || []).map(order => ({
      total: Number(order.total),
      itemIds: (Array.isArray(order.items) ? order.items : [])
        .map((item: { id?: string }) => item.id)
        .filter((id: unknown) => typeof id === 'string' && Object.hasOwn(catalog, id)),
    }));
    return new Response(JSON.stringify({ payments }), { headers });
  } catch (error) {
    console.error(error);
    return new Response(JSON.stringify({ error: 'Payments unavailable' }), { status: 503, headers });
  }
});
