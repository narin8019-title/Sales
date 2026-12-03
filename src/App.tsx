/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useMemo, useState } from 'react';
import { AuthModal } from './components/AuthModal';
import { Header } from './components/Header';
import { ProductCatalog } from './components/ProductCatalog';
import { QuotationBuilder } from './components/QuotationBuilder';
import { I18N } from './data/i18n';
import { PRODUCTS } from './data/products';
import {
  Language,
  QuotationFormMode,
  QuotationItem,
  QuotationMeta,
  SavedQuotation,
  TabKey,
  UserAccount,
} from './types';
import { fmtMoney, safeGet, safeSet } from './utils/storage';

const DEFAULT_CART: Record<string, number> = { p2: 4, p4: 2, p12: 3 };

const ALL_25_QUOTATION_ITEMS: QuotationItem[] = PRODUCTS.map((p) => ({
  id: p.id,
  qty: 1,
}));

const DEFAULT_QUOTATION_META: QuotationMeta = {
  docNo: '',
  docTitle: 'ประกาศราคาชิ้นส่วนไก่ชำแหละ',
  customerName: '',
  validRange: '1 ธันวาคม 2569 - 15 ธันวาคม 2569',
  issueDate: '23 พฤศจิกายน 2569',
};

export default function App() {
  const [lang, setLang] = useState<Language>(() => safeGet<Language>('knc_lang', 'th'));
  const [activeTab, setActiveTab] = useState<TabKey>('products');
  const [cart, setCart] = useState<Record<string, number>>(() =>
    safeGet<Record<string, number>>('knc_cart', DEFAULT_CART),
  );
  const [quotationMode, setQuotationMode] = useState<QuotationFormMode>(() =>
    safeGet<QuotationFormMode>('knc_quot_mode_v2', 'price-sheet'),
  );
  const [quotationItems, setQuotationItems] = useState<QuotationItem[]>(() =>
    safeGet<QuotationItem[]>('knc_quot_items_v2', ALL_25_QUOTATION_ITEMS),
  );
  const [quotationMeta, setQuotationMeta] = useState<QuotationMeta>(() =>
    safeGet<QuotationMeta>('knc_quot_meta_v2', DEFAULT_QUOTATION_META),
  );
  const [savedQuotations, setSavedQuotations] = useState<SavedQuotation[]>(() =>
    safeGet<SavedQuotation[]>('knc_saved_quotations_v2', []),
  );
  const [user, setUser] = useState<UserAccount | null>(() =>
    safeGet<UserAccount | null>('knc_user', null),
  );
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const t = I18N[lang] || I18N.th;

  useEffect(() => {
    safeSet('knc_lang', lang);
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    safeSet('knc_cart', cart);
  }, [cart]);

  useEffect(() => {
    safeSet('knc_quot_mode_v2', quotationMode);
  }, [quotationMode]);

  useEffect(() => {
    safeSet('knc_quot_items_v2', quotationItems);
  }, [quotationItems]);

  useEffect(() => {
    safeSet('knc_quot_meta_v2', quotationMeta);
  }, [quotationMeta]);

  useEffect(() => {
    safeSet('knc_saved_quotations_v2', savedQuotations);
  }, [savedQuotations]);

  useEffect(() => {
    safeSet('knc_user', user);
  }, [user]);

  useEffect(() => {
    if (!statusMessage) return;
    const timer = window.setTimeout(() => setStatusMessage(null), 5000);
    return () => window.clearTimeout(timer);
  }, [statusMessage]);

  const totalPacks = useMemo(
    () => Object.values(cart).reduce((sum, q) => sum + (q > 0 ? q : 0), 0),
    [cart],
  );

  const handleUpdateCart = (productId: string, delta: number) => {
    setCart((prev) => {
      const nextQty = Math.max(0, (prev[productId] || 0) + delta);
      if (nextQty === 0) {
        const copy = { ...prev };
        delete copy[productId];
        return copy;
      }
      return { ...prev, [productId]: nextQty };
    });
  };

  const handleClearCart = () => {
    setCart({});
  };

  const handleSendToQuotation = () => {
    const entries = Object.entries(cart).filter(([, qty]) => qty > 0);
    if (entries.length > 0) {
      setQuotationItems(entries.map(([id, qty]) => ({ id, qty })));
      setQuotationMode('order-quote');
      if (!quotationMeta.docNo) {
        setQuotationMeta((prev) => ({
          ...prev,
          docNo: 'QT-2569-012',
          docTitle: 'ใบเสนอราคาชิ้นส่วนไก่ชำแหละ',
        }));
      }
    }
    setActiveTab('quotation');
  };

  const handleLoadAll25 = () => {
    setQuotationItems(PRODUCTS.map((p) => ({ id: p.id, qty: 1 })));
    setQuotationMode('price-sheet');
    setQuotationMeta((prev) => ({
      ...prev,
      docTitle: 'ประกาศราคาชิ้นส่วนไก่ชำแหละ',
    }));
  };

  const handleAddQuotationProduct = (productId: string) => {
    setQuotationItems((prev) => {
      const existingIdx = prev.findIndex((item) => item.id === productId);
      if (existingIdx >= 0) {
        return prev.map((item, idx) =>
          idx === existingIdx ? { ...item, qty: item.qty + 1 } : item,
        );
      }
      return [...prev, { id: productId, qty: 1 }];
    });
  };

  const handleUpdateQuotationQty = (index: number, delta: number) => {
    setQuotationItems((prev) => {
      const target = prev[index];
      if (!target) return prev;
      const nextQty = Math.max(0, target.qty + delta);
      if (nextQty === 0) {
        return prev.filter((_, idx) => idx !== index);
      }
      return prev.map((item, idx) => (idx === index ? { ...item, qty: nextQty } : item));
    });
  };

  const handleUpdateQuotationPrice = (index: number, priceKg: number | undefined) => {
    setQuotationItems((prev) =>
      prev.map((item, idx) => (idx === index ? { ...item, customPriceKg: priceKg } : item)),
    );
  };

  const handleRemoveQuotationItem = (index: number) => {
    setQuotationItems((prev) => prev.filter((_, idx) => idx !== index));
  };

  const handleSaveQuotation = () => {
    const grandTotal = quotationItems.reduce((sum, item) => {
      const p = PRODUCTS.find((prod) => prod.id === item.id);
      if (!p) return sum;
      const unitPrice = item.customPriceKg ?? p.priceKg;
      return sum + unitPrice * p.packKg * item.qty;
    }, 0);
    const totalQuotePacks = quotationItems.reduce((sum, item) => sum + item.qty, 0);
    const record: SavedQuotation = {
      id: `qt_${Date.now()}`,
      mode: quotationMode,
      docNo: quotationMeta.docNo,
      docTitle: quotationMeta.docTitle,
      customerName: quotationMeta.customerName,
      validRange: quotationMeta.validRange,
      issueDate: quotationMeta.issueDate,
      items: quotationItems.map((item) => ({ ...item })),
      grandTotal,
      totalPacks: totalQuotePacks,
      savedAt: new Date().toISOString(),
    };
    setSavedQuotations((prev) => [record, ...prev].slice(0, 15));
    const label = record.docNo || record.issueDate;
    setStatusMessage(
      quotationMode === 'order-quote'
        ? `${t.savedNoticePrefix} ${label} (${fmtMoney(grandTotal)})`
        : `${t.savedNoticePrefix} ${label}`,
    );
  };

  const handleLoadQuotation = (saved: SavedQuotation) => {
    setQuotationMode(saved.mode);
    setQuotationMeta({
      docNo: saved.docNo,
      docTitle: saved.docTitle,
      customerName: saved.customerName,
      validRange: saved.validRange,
      issueDate: saved.issueDate,
    });
    setQuotationItems(saved.items.map((item) => ({ ...item })));
    setStatusMessage(saved.docNo || saved.issueDate);
  };

  const handleDeleteQuotation = (id: string) => {
    setSavedQuotations((prev) => prev.filter((sq) => sq.id !== id));
  };

  const handleSignIn = (email: string) => {
    setUser({ email });
    setAuthModalOpen(false);
  };

  const handleSignOut = () => {
    setUser(null);
    setAuthModalOpen(false);
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface font-body">
      <Header
        lang={lang}
        t={t}
        activeTab={activeTab}
        totalPacks={totalPacks}
        user={user}
        statusMessage={statusMessage}
        onChangeLang={setLang}
        onSwitchTab={setActiveTab}
        onOpenAuth={() => setAuthModalOpen(true)}
      />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 md:px-6 py-6 pb-24 md:pb-10">
        {activeTab === 'products' ? (
          <ProductCatalog
            t={t}
            cart={cart}
            onUpdateCart={handleUpdateCart}
            onClearCart={handleClearCart}
            onSendToQuotation={handleSendToQuotation}
          />
        ) : (
          <QuotationBuilder
            t={t}
            mode={quotationMode}
            meta={quotationMeta}
            items={quotationItems}
            savedQuotations={savedQuotations}
            onChangeMode={setQuotationMode}
            onChangeMeta={setQuotationMeta}
            onAddProduct={handleAddQuotationProduct}
            onUpdateQty={handleUpdateQuotationQty}
            onUpdatePrice={handleUpdateQuotationPrice}
            onRemoveItem={handleRemoveQuotationItem}
            onLoadAll25={handleLoadAll25}
            onSaveQuotation={handleSaveQuotation}
            onLoadQuotation={handleLoadQuotation}
            onDeleteQuotation={handleDeleteQuotation}
          />
        )}
      </main>

      <AuthModal
        open={authModalOpen}
        t={t}
        user={user}
        onClose={() => setAuthModalOpen(false)}
        onSignIn={handleSignIn}
        onSignOut={handleSignOut}
      />
    </div>
  );
}
