import { useI18n } from '@/lib/i18n';
import { Github, Send } from 'lucide-react';

export function Footer() {
  const { t } = useI18n();

  return (
    <footer className="border-t bg-card/50 mt-8">
      <div className="max-w-2xl mx-auto px-4 py-4 flex flex-col items-center gap-2 text-xs text-muted-foreground">
        <p>
          {t.madeWith}{' '}
          <a
            href="https://github.com/animemandir"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-foreground hover:text-primary transition-colors inline-flex items-center gap-1"
          >
            Aayush SC <Github className="h-3 w-3" />
          </a>
        </p>
        <a
          href="https://t.me/aayush_s_c"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 hover:text-primary transition-colors"
        >
          <Send className="h-3 w-3" />
          {t.reportErrors}
        </a>
      </div>
    </footer>
  );
}
