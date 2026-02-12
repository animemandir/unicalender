import { Button } from '@/components/ui/button';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { addDays, format } from 'date-fns';
import { ru } from 'date-fns/locale';

interface WeekNavigatorProps {
  weekStart: Date;
  onChange: (start: Date, end: Date) => void;
}

const STEP_DAYS = 3;

export function WeekNavigator({ weekStart, onChange }: WeekNavigatorProps) {
  const rangeEnd = addDays(weekStart, STEP_DAYS - 1);

  const navigate = (delta: number) => {
    const newStart = addDays(weekStart, delta * STEP_DAYS);
    const newEnd = addDays(newStart, STEP_DAYS - 1);
    newEnd.setHours(23, 59, 59);
    onChange(newStart, newEnd);
  };

  const goToToday = () => {
    const now = new Date();
    const start = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const end = addDays(start, STEP_DAYS - 1);
    end.setHours(23, 59, 59);
    onChange(start, end);
  };

  const label = `${format(weekStart, 'd MMM', { locale: ru })} — ${format(rangeEnd, 'd MMM yyyy', { locale: ru })}`;

  return (
    <div className="flex items-center gap-2">
      <Button variant="outline" size="icon" onClick={() => navigate(-1)} className="shrink-0">
        <ChevronLeft className="h-4 w-4" />
      </Button>

      <button
        onClick={goToToday}
        className="flex-1 min-w-0 text-center text-sm font-medium px-3 py-2 rounded-md hover:bg-accent transition-colors capitalize"
      >
        {label}
      </button>

      <Button variant="outline" size="icon" onClick={() => navigate(1)} className="shrink-0">
        <ChevronRight className="h-4 w-4" />
      </Button>
    </div>
  );
}
