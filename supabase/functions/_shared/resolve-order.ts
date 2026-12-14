import { catalog, type Product } from './catalog.ts';

export function resolveOrder(itemIds: unknown) {
  if (!Array.isArray(itemIds) || !itemIds.length || itemIds.length > 40 ||
      itemIds.some(id => typeof id !== 'string' || !Object.hasOwn(catalog, id)) ||
      new Set(itemIds).size !== itemIds.length) {
    throw new Error('Unbekannte oder doppelte Artikel.');
  }
  return itemIds.map((id: string) => {
    const product: Product = catalog[id];
    let contents = product.contents?.map(itemId => catalog[itemId]);
    if (product.mystery) {
      // Select three distinct, size-independent items server-side. The paid
      // order retains these contents privately for fulfillment.
      const pool = [...product.mysteryPool!];
      for (let i = pool.length - 1; i > 0; i--) {
        const j = crypto.getRandomValues(new Uint32Array(1))[0] % (i + 1);
        [pool[i], pool[j]] = [pool[j], pool[i]];
      }
      contents = pool.slice(0, 3);
    }
    return {
      id, name: product.name, price: product.price,
      ...(contents ? { contents: contents.map(item => ({ id: item.id, name: item.name, price: item.price })) } : {}),
    };
  });
}
