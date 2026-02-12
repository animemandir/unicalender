import { Button } from '@/components/ui/button';
import { useI18n } from '@/lib/i18n';

interface DateQuickSelectProps {
  onSelect: (start: Date, end: Date) => void;
}

export function DateQuickSelect({ onSelect }: DateQuickSelectProps) {
  const { t } = useI18n();

  const selectDay = (offsetDays: number) => {
    const d = new Date();
    d.setDate(d.getDate() + offsetDays);
    const start = new Date(d.getFullYear(), d.getMonth(), d.getDate(), 0, 0, 0);
    const end = new Date(d.getFullYear(), d.getMonth(), d.getDate(), 23, 59, 59);
    onSelect(start, end);
  };

  return (
    <div className="flex gap-2">
      <Button variant="outline" size="sm" className="flex-1 text-xs" onClick={() => selectDay(0)}>
        {t.today}
      </Button>
      <Button variant="outline" size="sm" className="flex-1 text-xs" onClick={() => selectDay(1)}>
        {t.tomorrow}
      </Button>
    </div>
  );
}
