// The anon key is safe to expose in a browser when RLS is configured correctly.
// Get it from Supabase: Project Settings > API > Project API keys > anon public.
window.UNISTARTER_SUPABASE = {
  anonKey: 'sb_publishable_9bEwP-4eWEAV1dxTmeUXYw_PYKaIgcI',
  paymentsFunctionUrl: 'https://clymzwmrbopzinkslfdu.supabase.co/functions/v1/recent-payments',
  checkoutFunctionUrl: 'https://clymzwmrbopzinkslfdu.supabase.co/functions/v1/create-checkout-session',
};
