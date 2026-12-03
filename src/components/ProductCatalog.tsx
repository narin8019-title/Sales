import { useMemo, useState } from 'react';
import { I18nStrings } from '../data/i18n';
import { PRODUCTS } from '../data/products';
import { ProductCategory } from '../types';
import { fmtMoney } from '../utils/storage';
import { ResilientImage } from './ResilientImage';

interface ProductCatalogProps {
  t: I18nStrings;
  cart: Record<string, number>;
  onUpdateCart: (productId: string, delta: number) => void;
  onClearCart: () => void;
  onSendToQuotation: () => void;
}

export function ProductCatalog({
  t,
  cart,
  onUpdateCart,
  onClearCart,
  onSendToQuotation,
}: ProductCatalogProps) {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<'all' | ProductCategory>('all');

  const filteredProducts = useMemo(() => {
    const query = search.trim().toLowerCase();
    return PRODUCTS.filter((p) => {
      if (category !== 'all' && p.cat !== category) return false;
      if (query && !p.name.toLowerCase().includes(query)) return false;
      return true;
    });
  }, [search, category]);

  const cartEntries = useMemo(() => {
    return Object.entries(cart)
      .filter(([, qty]) => qty > 0)
      .map(([id, qty]) => {
        const product = PRODUCTS.find((p) => p.id === id);
        return product ? { product, qty } : null;
      })
      .filter((entry): entry is NonNullable<typeof entry> => entry !== null);
  }, [cart]);

  const totalWeight = useMemo(
    () => cartEntries.reduce((sum, { product, qty }) => sum + product.packKg * qty, 0),
    [cartEntries],
  );

  const totalPrice = useMemo(
    () =>
      cartEntries.reduce(
        (sum, { product, qty }) => sum + product.priceKg * product.packKg * qty,
        0,
      ),
    [cartEntries],
  );

  return (
    <section aria-labelledby="products-heading" className="flex flex-col gap-6">
      {/* Header & Filters */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h2 id="products-heading" className="font-headline text-headline-lg text-on-surface">
            {t.productsTitle}
          </h2>
          <p className="font-body text-body-md text-on-surface-variant mt-0.5">
            {t.productsSubtitle}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="relative flex items-center w-full sm:w-64">
            <span
              className="material-symbols-outlined text-title-md text-outline absolute left-3 pointer-events-none"
              aria-hidden="true"
            >
              search
            </span>
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={t.searchPlaceholder}
              aria-label={t.searchPlaceholder}
              className="w-full rounded-md border border-outline-variant bg-surface-container-lowest pl-10 pr-3 py-2 text-body-md text-on-surface placeholder:text-outline focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </div>

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value as 'all' | ProductCategory)}
            aria-label={t.catAll}
            className="rounded-md border border-outline-variant bg-surface-container-lowest px-3 py-2 text-body-md text-on-surface focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
          >
            <option value="all">{t.catAll}</option>
            <option value="fresh">{t.catFresh}</option>
            <option value="offal">{t.catOffal}</option>
            <option value="roasted">{t.catRoasted}</option>
          </select>
        </div>
      </div>

      {/* Main Split: 2-col Catalog Grid + Sticky Order Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Product Cards Grid */}
        <div className="lg:col-span-8">
          {filteredProducts.length === 0 ? (
            <div className="bg-surface-container-lowest border border-outline-variant rounded-lg p-10 text-center flex flex-col items-center gap-3">
              <span className="material-symbols-outlined text-3xl text-outline" aria-hidden="true">
                search_off
              </span>
              <p className="font-body text-body-lg text-on-surface-variant">{t.noProductsFound}</p>
              <button
                type="button"
                onClick={() => {
                  setSearch('');
                  setCategory('all');
                }}
                className="px-4 py-2 rounded-md bg-primary text-on-primary font-label text-label-md hover:bg-primary-container transition-colors"
              >
                {t.resetFilter}
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-stretch">
              {filteredProducts.map((p) => {
                const qty = cart[p.id] || 0;
                const packPrice = p.priceKg * p.packKg;
                return (
                  <article
                    key={p.id}
                    className={`bg-surface-container-lowest border rounded-lg p-4 shadow-sm flex flex-col justify-between gap-3 h-full transition-colors ${
                      qty > 0 ? 'border-primary/60' : 'border-outline-variant'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <ResilientImage
                        src={p.img}
                        alt={p.name}
                        fallbackLabel={p.pack}
                        fallbackIcon="set_meal"
                        className="w-16 h-16 rounded-md object-cover border border-outline-variant shrink-0"
                      />
                      <div className="min-w-0 flex-1">
                        <h3 className="font-title text-title-md text-on-surface leading-snug">
                          {p.name}
                        </h3>
                        <p className="font-label text-label-md text-on-surface-variant mt-0.5">
                          {p.pack} · {p.size}
                        </p>
                        <span className="inline-block mt-1.5 px-2.5 py-0.5 rounded-full bg-brand-yellow-container text-on-brand-yellow-container font-label text-label-md tabular-nums">
                          ฿{p.priceKg}/{t.unitPerKg}
                        </span>
                      </div>
                    </div>

                    <footer className="flex items-center justify-between gap-2 pt-3 border-t border-outline-variant">
                      <span className="font-mono text-mono-md text-primary tabular-nums">
                        {fmtMoney(packPrice)} / {p.pack}
                      </span>
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => onUpdateCart(p.id, -1)}
                          disabled={qty === 0}
                          aria-label={`Decrease ${p.name}`}
                          className="w-8 h-8 rounded-md border border-outline-variant bg-surface-container-low text-on-surface inline-flex items-center justify-center hover:bg-surface-container-high disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                        >
                          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                            remove
                          </span>
                        </button>
                        <span className="w-7 text-center font-mono text-mono-md tabular-nums">
                          {qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateCart(p.id, 1)}
                          aria-label={`Increase ${p.name}`}
                          className="w-8 h-8 rounded-md bg-primary text-on-primary inline-flex items-center justify-center hover:bg-primary-container transition-colors"
                        >
                          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                            add
                          </span>
                        </button>
                      </div>
                    </footer>
                  </article>
                );
              })}
            </div>
          )}
        </div>

        {/* Sticky Order Cart Summary Panel */}
        <aside className="lg:col-span-4 bg-surface-container-lowest border border-outline-variant rounded-lg p-5 shadow-sm lg:sticky lg:top-32 flex flex-col gap-4">
          <header className="flex items-center justify-between border-b border-outline-variant pb-3">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-title-lg text-primary" aria-hidden="true">
                shopping_cart
              </span>
              <h3 className="font-headline text-title-lg text-on-surface">{t.cartTitle}</h3>
            </div>
            {cartEntries.length > 0 && (
              <button
                type="button"
                onClick={onClearCart}
                className="font-label text-label-md text-expense hover:underline whitespace-nowrap shrink-0"
              >
                {t.clearCart}
              </button>
            )}
          </header>

          <div className="flex flex-col gap-2.5 max-h-72 overflow-y-auto">
            {cartEntries.length === 0 ? (
              <p className="text-body-md text-on-surface-variant py-4 text-center">
                {t.emptyCart}
              </p>
            ) : (
              cartEntries.map(({ product, qty }) => {
                const packPrice = product.priceKg * product.packKg;
                return (
                  <div
                    key={product.id}
                    className="flex items-center justify-between gap-2 p-2.5 rounded-md bg-surface-container-low"
                  >
                    <div className="min-w-0">
                      <p className="font-label text-label-md text-on-surface truncate">
                        {product.name}
                      </p>
                      <p className="font-mono text-label-md text-on-surface-variant tabular-nums">
                        {qty} x {fmtMoney(packPrice)}
                      </p>
                    </div>
                    <span className="font-mono text-mono-md text-primary tabular-nums shrink-0">
                      {fmtMoney(packPrice * qty)}
                    </span>
                  </div>
                );
              })
            )}
          </div>

          <div className="border-t border-outline-variant pt-3 flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <span className="font-body text-body-md text-on-surface-variant">
                {t.totalWeight}
              </span>
              <span className="font-mono text-mono-md text-on-surface tabular-nums">
                {totalWeight.toLocaleString('en-US')} {t.unitKg}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="font-title text-title-md text-on-surface">{t.totalAmount}</span>
              <span className="font-headline text-headline-md text-primary tabular-nums">
                {fmtMoney(totalPrice)}
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-2 pt-1">
            <button
              type="button"
              onClick={onSendToQuotation}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-md bg-primary text-on-primary font-label text-label-lg hover:bg-primary-container transition-colors whitespace-nowrap"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                description
              </span>
              <span>{t.btnToQuotation}</span>
            </button>
          </div>
        </aside>
      </div>
    </section>
  );
}
