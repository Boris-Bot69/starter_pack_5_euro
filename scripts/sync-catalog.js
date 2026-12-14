const fs = require('node:fs');
const collections = require('../catalog-data.js');
const catalog = Object.fromEntries(Object.values(collections).flatMap(c => c.flatMap(g => g.items)).map(i => [i.id, i]));
fs.mkdirSync('supabase/functions/_shared', { recursive: true });
fs.writeFileSync('supabase/functions/_shared/catalog.ts', `// Generated from catalog-data.js; run node scripts/sync-catalog.js after changes.
export type MysteryItem = { id: string; name: string; en: string; price: number };
export type Product = MysteryItem & { icon?: string; description?: string; enDescription?: string; contents?: string[]; mystery?: boolean; mysteryPool?: MysteryItem[] };
export const catalog: Record<string, Product> = ${JSON.stringify(catalog, null, 2)};
`);
