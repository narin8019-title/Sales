import { BRAND_LOGO_URL } from '../data/products';
import { I18nStrings } from '../data/i18n';
import { Language, TabKey, UserAccount } from '../types';
import { ResilientImage } from './ResilientImage';

interface HeaderProps {
  lang: Language;
  t: I18nStrings;
  activeTab: TabKey;
  totalPacks: number;
  user: UserAccount | null;
  statusMessage: string | null;
  onChangeLang: (lang: Language) => void;
  onSwitchTab: (tab: TabKey) => void;
  onOpenAuth: () => void;
}

const LANGUAGES: { code: Language; label: string }[] = [
  { code: 'th', label: 'ไทย' },
  { code: 'en', label: 'EN' },
  { code: 'my', label: 'မြန်မာ' },
];

export function Header({
  lang,
  t,
  activeTab,
  totalPacks,
  user,
  statusMessage,
  onChangeLang,
  onSwitchTab,
  onOpenAuth,
}: HeaderProps) {
  const syncLabel = statusMessage
    ? statusMessage
    : user
      ? user.email
      : t.localSaved;

  return (
    <>
      <header className="no-print sticky top-0 z-30 bg-primary text-on-primary shadow-md border-b border-primary-container">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-3 flex items-center justify-between gap-3">
          {/* Brand Identity */}
          <div className="flex items-center gap-3 min-w-0">
            <ResilientImage
              src={BRAND_LOGO_URL}
              alt={t.brandName}
              fallbackLabel="S&F"
              fallbackIcon="storefront"
              className="w-11 h-11 rounded-full object-cover border-2 border-brand-yellow-container shrink-0 bg-surface-container-lowest"
            />
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h1 className="font-headline text-title-lg text-on-primary truncate">
                  {t.brandName}
                </h1>
                <span className="hidden sm:inline-flex px-2 py-0.5 rounded-full bg-brand-yellow-container text-on-brand-yellow-container font-label text-label-md shrink-0">
                  S&amp;F
                </span>
              </div>
              <p className="font-label text-label-md text-on-primary-container truncate">
                {t.brandSub}
              </p>
            </div>
          </div>

          {/* Global Actions: Language Switcher + Account Sign-In */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <div
              role="group"
              aria-label="Language switcher"
              className="inline-flex items-center p-1 rounded-full bg-primary-container border border-on-primary-container/20 gap-0.5"
            >
              {LANGUAGES.map((item) => {
                const isActive = lang === item.code;
                return (
                  <button
                    key={item.code}
                    type="button"
                    onClick={() => onChangeLang(item.code)}
                    aria-pressed={isActive}
                    className={`px-2.5 py-1 rounded-full font-label text-label-md whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-yellow-container ${
                      isActive
                        ? 'bg-brand-yellow-container text-on-brand-yellow-container'
                        : 'text-on-primary-container hover:text-on-primary'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={onOpenAuth}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-yellow-container text-on-brand-yellow-container font-label text-label-md shadow-sm hover:bg-secondary-container transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                account_circle
              </span>
              <span className="hidden sm:inline max-w-[140px] truncate">
                {user ? user.email.split('@')[0] : t.signInHeaderLabel}
              </span>
            </button>
          </div>
        </div>

        {/* Desktop Navigation Bar */}
        <nav className="hidden md:block bg-surface-container-lowest text-on-surface border-b border-outline-variant">
          <div className="max-w-7xl mx-auto px-6 flex items-center justify-between gap-4">
            <div role="tablist" aria-label="Main navigation" className="flex items-center gap-2 py-2">
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'products'}
                onClick={() => onSwitchTab('products')}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-md font-label text-label-lg whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  activeTab === 'products'
                    ? 'bg-primary text-on-primary'
                    : 'text-on-surface-variant hover:bg-surface-container-low'
                }`}
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  shopping_bag
                </span>
                <span>{t.navProducts}</span>
                {totalPacks > 0 && (
                  <span className="px-2 py-0.5 rounded-full bg-brand-yellow-container text-on-brand-yellow-container font-label text-label-md tabular-nums">
                    {totalPacks}
                  </span>
                )}
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'quotation'}
                onClick={() => onSwitchTab('quotation')}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-md font-label text-label-lg whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  activeTab === 'quotation'
                    ? 'bg-primary text-on-primary'
                    : 'text-on-surface-variant hover:bg-surface-container-low'
                }`}
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  description
                </span>
                <span>{t.navQuotation}</span>
              </button>
            </div>

            <div className="flex items-center gap-2 text-on-surface-variant py-2 min-w-0">
              <span className="material-symbols-outlined text-title-md text-success shrink-0" aria-hidden="true">
                cloud_done
              </span>
              <span className="font-label text-label-md truncate">{syncLabel}</span>
            </div>
          </div>
        </nav>
      </header>

      {/* Mobile Bottom Navigation Bar */}
      <nav
        aria-label="Mobile navigation"
        className="no-print md:hidden fixed bottom-0 inset-x-0 z-30 bg-surface-container-lowest border-t border-outline-variant shadow-lg px-2 py-1.5 flex items-center justify-around"
      >
        <button
          type="button"
          onClick={() => onSwitchTab('products')}
          className={`relative flex flex-col items-center gap-0.5 px-4 py-1 rounded-md transition-colors ${
            activeTab === 'products' ? 'text-primary' : 'text-on-surface-variant'
          }`}
        >
          <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
            shopping_bag
          </span>
          <span className="font-label text-label-md whitespace-nowrap">{t.navProductsShort}</span>
          {totalPacks > 0 && (
            <span className="absolute top-0 right-1 px-1.5 rounded-full bg-brand-yellow-container text-on-brand-yellow-container font-label text-label-sm tabular-nums">
              {totalPacks}
            </span>
          )}
        </button>

        <button
          type="button"
          onClick={() => onSwitchTab('quotation')}
          className={`flex flex-col items-center gap-0.5 px-4 py-1 rounded-md transition-colors ${
            activeTab === 'quotation' ? 'text-primary' : 'text-on-surface-variant'
          }`}
        >
          <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
            description
          </span>
          <span className="font-label text-label-md whitespace-nowrap">{t.navQuotShort}</span>
        </button>
      </nav>
    </>
  );
}
