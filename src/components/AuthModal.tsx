import { useState, type FormEvent } from 'react';
import { I18nStrings } from '../data/i18n';
import { UserAccount } from '../types';

interface AuthModalProps {
  open: boolean;
  t: I18nStrings;
  user: UserAccount | null;
  onClose: () => void;
  onSignIn: (email: string) => void;
  onSignOut: () => void;
}

export function AuthModal({
  open,
  t,
  user,
  onClose,
  onSignIn,
  onSignOut,
}: AuthModalProps) {
  const [email, setEmail] = useState(user?.email || 'kainumchok.sales@gmail.com');

  if (!open) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed) return;
    onSignIn(trimmed);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
      className="no-print fixed inset-0 z-50 bg-on-surface/50 flex items-center justify-center p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-surface-container-lowest border border-outline-variant rounded-xl max-w-md w-full p-6 shadow-xl flex flex-col gap-4">
        <header className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-title-lg text-primary" aria-hidden="true">
              account_circle
            </span>
            <h3 id="auth-modal-title" className="font-headline text-title-lg text-on-surface">
              {t.authTitle}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="w-8 h-8 rounded-full hover:bg-surface-container-low inline-flex items-center justify-center transition-colors"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              close
            </span>
          </button>
        </header>

        <p className="font-body text-body-md text-on-surface-variant">{t.authDesc}</p>

        {user ? (
          <div className="bg-success-container text-on-success-container rounded-lg p-3.5 flex items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="font-label text-label-lg truncate">{user.email}</p>
              <p className="font-label text-label-md">{t.authConnectedLabel}</p>
            </div>
            <button
              type="button"
              onClick={onSignOut}
              className="px-3 py-1.5 rounded-md bg-surface-container-lowest text-expense font-label text-label-md hover:bg-surface-container-low transition-colors shrink-0"
            >
              {t.btnSignOut}
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-3">
            <label className="flex flex-col gap-1">
              <span className="font-label text-label-md text-on-surface">
                {t.authEmailLabel}
              </span>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="example@gmail.com"
                className="rounded-md border border-outline-variant bg-surface-container-low px-3 py-2 text-body-md focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </label>
            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-md bg-primary text-on-primary font-label text-label-lg hover:bg-primary-container transition-colors"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                login
              </span>
              <span>{t.btnSignInGmail}</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
