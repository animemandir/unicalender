import { useI18n } from '@/lib/i18n';
import type { Lang } from '@/lib/i18n';

export function LanguageToggle() {
  const { lang, setLang } = useI18n();

  const toggle = () => {
    const next: Lang = lang === 'ru' ? 'en' : 'ru';
    setLang(next);
  };

  return (
    <button
      onClick={toggle}
      className="text-xs font-medium px-2.5 py-1 rounded-md border bg-card hover:bg-accent transition-colors"
      aria-label="Toggle language"
    >
      {lang === 'ru' ? 'EN' : 'RU'}
    </button>
  );
}
