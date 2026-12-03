import { Fragment, useMemo, useState } from 'react';
import { I18nStrings } from '../data/i18n';
import { BRAND_LOGO_URL, PRODUCTS } from '../data/products';
import {
  QuotationFormMode,
  QuotationItem,
  QuotationMeta,
  SavedQuotation,
} from '../types';
import { fmtMoney } from '../utils/storage';
import { ResilientImage } from './ResilientImage';

interface QuotationBuilderProps {
  t: I18nStrings;
  mode: QuotationFormMode;
  meta: QuotationMeta;
  items: QuotationItem[];
  savedQuotations: SavedQuotation[];
  onChangeMode: (mode: QuotationFormMode) => void;
  onChangeMeta: (next: QuotationMeta) => void;
  onAddProduct: (productId: string) => void;
  onUpdateQty: (index: number, delta: number) => void;
  onUpdatePrice: (index: number, priceKg: number | undefined) => void;
  onRemoveItem: (index: number) => void;
  onLoadAll25: () => void;
  onSaveQuotation: () => void;
  onLoadQuotation: (saved: SavedQuotation) => void;
  onDeleteQuotation: (id: string) => void;
}

function renderItemNameWithHighlight(name: string) {
  const token = '(ไม่หมัก)';
  if (!name.includes(token)) return name;
  const parts = name.split(token);
  return (
    <>
      {parts.map((part, idx) => (
        <Fragment key={idx}>
          {part}
          {idx < parts.length - 1 && (
            <span className="text-[#C0000D] font-semibold">{token}</span>
          )}
        </Fragment>
      ))}
    </>
  );
}

export function QuotationBuilder({
  t,
  mode,
  meta,
  items,
  savedQuotations,
  onChangeMode,
  onChangeMeta,
  onAddProduct,
  onUpdateQty,
  onUpdatePrice,
  onRemoveItem,
  onLoadAll25,
  onSaveQuotation,
  onLoadQuotation,
  onDeleteQuotation,
}: QuotationBuilderProps) {
  const [selectedProductId, setSelectedProductId] = useState(PRODUCTS[0].id);

  const resolvedRows = useMemo(() => {
    return items
      .map((item, idx) => {
        const product = PRODUCTS.find((p) => p.id === item.id);
        if (!product) return null;
        const unitPrice = item.customPriceKg ?? product.priceKg;
        return {
          idx,
          product,
          qty: item.qty,
          unitPrice,
          isCustomPrice: item.customPriceKg !== undefined && item.customPriceKg !== product.priceKg,
          rowTotal: unitPrice * product.packKg * item.qty,
        };
      })
      .filter((row): row is NonNullable<typeof row> => row !== null);
  }, [items]);

  const totalPacks = useMemo(
    () => resolvedRows.reduce((sum, r) => sum + r.qty, 0),
    [resolvedRows],
  );

  const grandTotal = useMemo(
    () => resolvedRows.reduce((sum, r) => sum + r.rowTotal, 0),
    [resolvedRows],
  );

  return (
    <section aria-labelledby="quotation-heading" className="flex flex-col gap-6">
      {/* Top Action Header */}
      <div className="no-print flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 id="quotation-heading" className="font-headline text-headline-lg text-on-surface">
            {t.quotTitle}
          </h2>
          <p className="font-body text-body-md text-on-surface-variant mt-0.5">
            {t.quotSubtitle}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onSaveQuotation}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-primary text-on-primary font-label text-label-lg hover:bg-primary-container transition-colors whitespace-nowrap"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              save
            </span>
            <span>{t.btnSaveQuot}</span>
          </button>

          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-brand-yellow-container text-on-brand-yellow-container font-label text-label-lg hover:bg-secondary-container transition-colors whitespace-nowrap"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              print
            </span>
            <span>{t.btnPrintQuot}</span>
          </button>
        </div>
      </div>

      {/* Editor Sidebar + Official A4 Paper Preview */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Editor Controls */}
        <div className="no-print lg:col-span-4 flex flex-col gap-4">
          <div className="bg-surface-container-lowest border border-outline-variant rounded-lg p-5 shadow-sm flex flex-col gap-4">
            <h3 className="font-title text-title-md text-on-surface border-b border-outline-variant pb-2">
              {t.quotCustomerInfo}
            </h3>

            {/* Mode Switcher */}
            <div className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-on-surface">{t.quotModeLabel}</span>
              <div className="grid grid-cols-2 gap-1.5 p-1 rounded-md bg-surface-container-low border border-outline-variant">
                <button
                  type="button"
                  onClick={() => onChangeMode('price-sheet')}
                  className={`px-2.5 py-1.5 rounded text-label-md font-label transition-colors ${
                    mode === 'price-sheet'
                      ? 'bg-primary text-on-primary shadow-sm'
                      : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  {t.quotModePriceSheet}
                </button>
                <button
                  type="button"
                  onClick={() => onChangeMode('order-quote')}
                  className={`px-2.5 py-1.5 rounded text-label-md font-label transition-colors ${
                    mode === 'order-quote'
                      ? 'bg-primary text-on-primary shadow-sm'
                      : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  {t.quotModeOrderQuote}
                </button>
              </div>
            </div>

            <button
              type="button"
              onClick={onLoadAll25}
              className="w-full inline-flex items-center justify-center gap-2 px-3 py-2 rounded-md border border-primary/40 bg-surface-container-low text-primary font-label text-label-md hover:bg-surface-container transition-colors"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                playlist_add_check
              </span>
              <span>{t.quotLoadAll25}</span>
            </button>

            <label className="flex flex-col gap-1">
              <span className="font-label text-label-md text-on-surface">{t.quotDocTitleLabel}</span>
              <input
                type="text"
                value={meta.docTitle}
                onChange={(e) => onChangeMeta({ ...meta, docTitle: e.target.value })}
                className="rounded-md border border-outline-variant bg-surface-container-low px-3 py-2 text-body-md focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </label>

            <div className="grid grid-cols-2 gap-2.5">
              <label className="flex flex-col gap-1">
                <span className="font-label text-label-md text-on-surface">{t.quotIssueDateLabel}</span>
                <input
                  type="text"
                  value={meta.issueDate}
                  onChange={(e) => onChangeMeta({ ...meta, issueDate: e.target.value })}
                  className="rounded-md border border-outline-variant bg-surface-container-low px-3 py-2 text-body-md focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </label>

              <label className="flex flex-col gap-1">
                <span className="font-label text-label-md text-on-surface">{t.quotDocNo}</span>
                <input
                  type="text"
                  value={meta.docNo}
                  onChange={(e) => onChangeMeta({ ...meta, docNo: e.target.value })}
                  placeholder="QT-2569-012"
                  className="rounded-md border border-outline-variant bg-surface-container-low px-3 py-2 text-body-md font-mono focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </label>
            </div>

            <label className="flex flex-col gap-1">
              <span className="font-label text-label-md text-on-surface">{t.quotValidRange}</span>
              <input
                type="text"
                value={meta.validRange}
                onChange={(e) => onChangeMeta({ ...meta, validRange: e.target.value })}
                className="rounded-md border border-outline-variant bg-surface-container-low px-3 py-2 text-body-md focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </label>

            <label className="flex flex-col gap-1">
              <span className="font-label text-label-md text-on-surface">{t.quotCustomerName}</span>
              <input
                type="text"
                value={meta.customerName}
                onChange={(e) => onChangeMeta({ ...meta, customerName: e.target.value })}
                placeholder="เช่น ร้านอาหารครัวทองคำ"
                className="rounded-md border border-outline-variant bg-surface-container-low px-3 py-2 text-body-md focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </label>

            <div className="flex flex-col gap-1">
              <span className="font-label text-label-md text-on-surface">{t.quotAddProduct}</span>
              <div className="flex gap-2">
                <select
                  value={selectedProductId}
                  onChange={(e) => setSelectedProductId(e.target.value)}
                  aria-label={t.quotAddProduct}
                  className="flex-1 min-w-0 rounded-md border border-outline-variant bg-surface-container-low px-3 py-2 text-body-md focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                >
                  {PRODUCTS.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name} (฿{p.priceKg}/{t.unitPerKg})
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  onClick={() => onAddProduct(selectedProductId)}
                  className="px-3 py-2 rounded-md bg-primary text-on-primary font-label text-label-md hover:bg-primary-container transition-colors shrink-0 whitespace-nowrap"
                >
                  {t.quotBtnAdd}
                </button>
              </div>
            </div>
          </div>

          {savedQuotations.length > 0 && (
            <div className="bg-surface-container-lowest border border-outline-variant rounded-lg p-5 shadow-sm flex flex-col gap-3">
              <h3 className="font-title text-title-md text-on-surface border-b border-outline-variant pb-2">
                {t.quotSavedListTitle}
              </h3>
              <div className="flex flex-col gap-2 max-h-60 overflow-y-auto">
                {savedQuotations.map((sq) => (
                  <div
                    key={sq.id}
                    className="flex items-center justify-between gap-2 p-2.5 rounded-md bg-surface-container-low"
                  >
                    <div className="min-w-0">
                      <p className="font-mono text-label-md text-on-surface truncate">
                        {sq.docNo || sq.issueDate}
                      </p>
                      <p className="font-body text-label-md text-on-surface-variant truncate">
                        {sq.customerName || sq.docTitle} · {sq.items.length} รายการ
                      </p>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => onLoadQuotation(sq)}
                        className="px-2.5 py-1 rounded bg-primary text-on-primary font-label text-label-sm hover:bg-primary-container transition-colors"
                      >
                        {t.quotLoad}
                      </button>
                      <button
                        type="button"
                        onClick={() => onDeleteQuotation(sq.id)}
                        className="px-2 py-1 rounded border border-outline-variant text-expense font-label text-label-sm hover:bg-surface-container-high transition-colors"
                      >
                        {t.quotDelete}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Official A4 Paper Preview (Faithfully Modeled after 69.pdf) */}
        <div
          id="quotation-paper"
          className="lg:col-span-8 bg-white text-slate-900 border border-outline-variant rounded-lg p-5 sm:p-8 shadow-sm flex flex-col gap-3"
        >
          {/* Company Letterhead */}
          <div className="flex items-center gap-3.5 pb-1">
            <ResilientImage
              src={BRAND_LOGO_URL}
              alt="S&F SiamFeedAndFood Logo"
              fallbackLabel="S&F"
              fallbackIcon="storefront"
              className="w-16 h-16 rounded-full object-cover border-2 border-[#EAB308] shrink-0"
            />
            <div className="min-w-0">
              <h3 className="font-headline text-title-md sm:text-title-lg font-bold text-slate-900 leading-tight">
                {t.companyFullName}
              </h3>
              <p className="font-body text-xs sm:text-sm font-semibold text-slate-800 mt-0.5">
                {t.companyAddress}
              </p>
              <p className="font-body text-xs sm:text-sm font-semibold text-slate-800">
                {t.companyPhone}
              </p>
            </div>
          </div>

          {/* Blue Divider & Right-Aligned Issue Date */}
          <div className="border-t border-[#1B75BC] pt-1.5 flex items-center justify-between gap-2 text-xs sm:text-sm font-semibold text-slate-900">
            <span className="font-mono text-xs text-slate-700">
              {meta.docNo ? `${t.quotDocNo}: ${meta.docNo}` : ''}
            </span>
            <span>
              {t.quotDatePrefix} {meta.issueDate}
            </span>
          </div>

          {/* Centered Title Band Between Blue Horizontal Rules */}
          <div className="border-y border-[#1B75BC] py-1.5 text-center">
            <h4 className="font-headline text-sm sm:text-base font-bold text-slate-900">
              {meta.docTitle}
            </h4>
          </div>

          {/* Blue Effective Period & Optional Customer Line */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-xs sm:text-sm pt-0.5">
            <p className="font-semibold text-[#1B75BC]">
              {t.quotEffectivePrefix} {meta.validRange}
            </p>
            {meta.customerName.trim() && (
              <p className="font-semibold text-slate-900">
                <span className="text-slate-600">{t.quotToCustomer}</span> {meta.customerName}
              </p>
            )}
          </div>

          {/* Crisp Bordered Price / Quotation Table (matching 69.pdf grid) */}
          <div className="overflow-x-auto">
            <table className="w-full border-collapse border border-slate-900 text-xs sm:text-sm">
              <thead>
                <tr className="bg-white text-slate-900">
                  <th className="border border-slate-900 px-2.5 py-2 text-center font-bold">
                    {t.colItem}
                  </th>
                  <th className="border border-slate-900 px-2.5 py-2 text-center font-bold whitespace-nowrap">
                    {t.colPackaging}
                  </th>
                  <th className="border border-slate-900 px-2.5 py-2 text-center font-bold whitespace-nowrap">
                    {t.colSize}
                  </th>
                  <th className="border border-slate-900 px-2.5 py-2 text-center font-bold whitespace-nowrap">
                    {t.colPriceKg}
                  </th>
                  {mode === 'order-quote' && (
                    <>
                      <th className="border border-slate-900 px-2 py-2 text-center font-bold whitespace-nowrap">
                        {t.colQty}
                      </th>
                      <th className="border border-slate-900 px-2.5 py-2 text-right font-bold whitespace-nowrap">
                        {t.colTotal}
                      </th>
                    </>
                  )}
                  <th className="no-print border border-slate-900 px-1.5 py-2 text-center font-bold w-9">
                    <span className="sr-only">{t.colRemove}</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {resolvedRows.length === 0 ? (
                  <tr>
                    <td
                      colSpan={mode === 'order-quote' ? 7 : 5}
                      className="border border-slate-900 px-3 py-8 text-center text-slate-500"
                    >
                      {t.emptyCart}
                    </td>
                  </tr>
                ) : (
                  resolvedRows.map(({ idx, product, qty, unitPrice, isCustomPrice, rowTotal }) => {
                    const priceColorClass = isCustomPrice
                      ? 'text-[#1B75BC]'
                      : product.priceTrend === 'down'
                        ? 'text-[#008A3E]'
                        : product.priceTrend === 'up'
                          ? 'text-[#D90429]'
                          : 'text-slate-900';

                    return (
                      <tr key={`${product.id}-${idx}`} className="hover:bg-slate-50/70">
                        <td className="border border-slate-900 px-2.5 py-1.5 font-medium text-slate-900">
                          {renderItemNameWithHighlight(product.name)}
                        </td>
                        <td className="border border-slate-900 px-2.5 py-1.5 text-center font-semibold text-slate-900 whitespace-nowrap">
                          {product.pack}
                        </td>
                        <td className="border border-slate-900 px-2.5 py-1.5 text-center font-medium text-slate-900 whitespace-nowrap">
                          {product.size}
                        </td>
                        <td className="border border-slate-900 px-2 py-1 text-center font-bold tabular-nums">
                          <input
                            type="number"
                            min={0}
                            step={1}
                            aria-label={`${t.colPriceKg} ${product.name}`}
                            value={unitPrice}
                            onChange={(e) => {
                              const parsed = Number(e.target.value);
                              if (!Number.isNaN(parsed) && parsed >= 0) {
                                onUpdatePrice(idx, parsed);
                              }
                            }}
                            className={`w-16 text-center font-bold bg-transparent rounded px-1 py-0.5 tabular-nums focus:bg-yellow-50 focus:outline-1 focus:outline-primary ${priceColorClass}`}
                          />
                        </td>
                        {mode === 'order-quote' && (
                          <>
                            <td className="border border-slate-900 px-2 py-1 text-center">
                              <div className="inline-flex items-center gap-1">
                                <button
                                  type="button"
                                  onClick={() => onUpdateQty(idx, -1)}
                                  aria-label={`Decrease quantity for ${product.name}`}
                                  className="no-print w-5 h-5 rounded bg-slate-100 text-slate-800 text-xs font-bold hover:bg-slate-200 transition-colors"
                                >
                                  -
                                </button>
                                <span className="font-mono w-7 text-center font-semibold tabular-nums">
                                  {qty}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => onUpdateQty(idx, 1)}
                                  aria-label={`Increase quantity for ${product.name}`}
                                  className="no-print w-5 h-5 rounded bg-slate-100 text-slate-800 text-xs font-bold hover:bg-slate-200 transition-colors"
                                >
                                  +
                                </button>
                              </div>
                            </td>
                            <td className="border border-slate-900 px-2.5 py-1.5 text-right font-mono font-bold text-slate-900 tabular-nums whitespace-nowrap">
                              {fmtMoney(rowTotal)}
                            </td>
                          </>
                        )}
                        <td className="no-print border border-slate-900 px-1 py-1 text-center">
                          <button
                            type="button"
                            onClick={() => onRemoveItem(idx)}
                            title={t.colRemove}
                            aria-label={`${t.colRemove} ${product.name}`}
                            className="w-6 h-6 rounded inline-flex items-center justify-center text-slate-400 hover:text-expense hover:bg-red-50 transition-colors"
                          >
                            <span className="material-symbols-outlined text-base" aria-hidden="true">
                              close
                            </span>
                          </button>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
              {mode === 'order-quote' && (
                <tfoot>
                  <tr className="bg-slate-50 font-bold">
                    <td
                      colSpan={4}
                      className="border border-slate-900 px-3 py-2 text-right text-slate-900"
                    >
                      {t.grandTotalLabel}
                    </td>
                    <td className="border border-slate-900 px-2 py-2 text-center font-mono tabular-nums">
                      {totalPacks}
                    </td>
                    <td className="border border-slate-900 px-2.5 py-2 text-right font-mono text-primary tabular-nums whitespace-nowrap">
                      {fmtMoney(grandTotal)}
                    </td>
                    <td className="no-print border border-slate-900" />
                  </tr>
                </tfoot>
              )}
            </table>
          </div>

          {/* Bottom Terms (Left) & Official Stamp + Signature (Right) */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 pt-2 items-end">
            {/* Red Terms & Conditions from 69.pdf */}
            <div className="md:col-span-8 text-[#C0000D] text-[11px] sm:text-xs leading-relaxed font-medium">
              <p className="font-semibold">
                {t.quotTermsLead} {meta.validRange}
              </p>
              <div className="pl-6 sm:pl-9 flex flex-col gap-0.5">
                {t.quotTermsLines.map((line, i) => (
                  <p key={i} className={line.startsWith(';') ? '' : 'pl-2'}>
                    {line}
                  </p>
                ))}
              </div>
            </div>

            {/* Signature & S&F Official Company Stamp */}
            <div className="md:col-span-4 flex flex-col items-center text-center text-xs sm:text-sm text-slate-900 pt-2">
              <p className="font-medium">{t.quotRegards}</p>

              {/* Official S&F Rubber Stamp SVG */}
              <div className="my-2 flex items-center justify-center" aria-hidden="true">
                <svg
                  viewBox="0 0 180 76"
                  className="w-36 h-16 text-[#1E3A8A] opacity-90 -rotate-2 select-none"
                  fill="none"
                >
                  <rect
                    x="38"
                    y="4"
                    width="104"
                    height="36"
                    rx="7"
                    stroke="currentColor"
                    strokeWidth="2.5"
                  />
                  <rect
                    x="43"
                    y="9"
                    width="94"
                    height="26"
                    rx="4"
                    stroke="currentColor"
                    strokeWidth="1"
                  />
                  <text
                    x="90"
                    y="28"
                    textAnchor="middle"
                    fill="currentColor"
                    fontSize="18"
                    fontWeight="800"
                    letterSpacing="2"
                  >
                    S &amp; F
                  </text>
                  <text
                    x="90"
                    y="54"
                    textAnchor="middle"
                    fill="currentColor"
                    fontSize="10.5"
                    fontWeight="700"
                  >
                    บริษัท สยามฟีดแอนด์ฟู้ด จำกัด
                  </text>
                  <text
                    x="90"
                    y="67"
                    textAnchor="middle"
                    fill="currentColor"
                    fontSize="8.5"
                    fontWeight="700"
                    letterSpacing="0.5"
                  >
                    SIAM FEED AND FOOD CO., LTD.
                  </text>
                </svg>
              </div>

              <p className="font-semibold text-slate-900">{t.quotSignName}</p>
              <p className="font-medium text-slate-700 text-xs">{t.quotSignRole}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
