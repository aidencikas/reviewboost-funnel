import { useI18n } from '../i18n';

export function LanguageToggle() {
  const { lang, toggle } = useI18n();

  return (
    <button
      onClick={toggle}
      className="lang-toggle inline-flex items-center gap-1 text-xs sm:text-sm font-medium uppercase tracking-wider"
      style={{ color: 'var(--color-text-muted)' }}
      aria-label={lang === 'lt' ? 'Switch to English' : 'Switch to Lithuanian'}
    >
      <span className={lang === 'lt' ? 'text-white font-semibold' : ''}>LT</span>
      <span style={{ color: 'var(--color-text-muted)' }}>/</span>
      <span className={lang === 'en' ? 'text-white font-semibold' : ''}>EN</span>
    </button>
  );
}
