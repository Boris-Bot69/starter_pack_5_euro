const fs = require('node:fs');
const collections = require('../catalog-data.js');
const catalog = Object.fromEntries(Object.values(collections).flatMap(c => c.flatMap(g => g.items)).map(i => [i.id, i]));
fs.mkdirSync('supabase/functions/_shared', { recursive: true });
fs.writeFileSync('supabase/functions/_shared/catalog.ts', `// Generated from catalog-data.js; run node scripts/sync-catalog.js after changes.
export type Product = { id: string; name: string; en: string; price: number; contents?: string[]; mystery?: boolean; mysteryPool?: string[] };
export const catalog: Record<string, Product> = ${JSON.stringify(catalog, null, 2)};
`);
