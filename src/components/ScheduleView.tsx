import type { Lesson } from '@/lib/api';
import { groupLessonsByDate } from '@/lib/api';
import { LessonCard } from './LessonCard';
import { Loader2, CalendarX } from 'lucide-react';
import { useMemo } from 'react';
import { useI18n } from '@/lib/i18n';

interface ScheduleViewProps {
  lessons: Lesson[] | undefined;
  isLoading: boolean;
  isError: boolean;
  error: Error | null;
  hasGroup: boolean;
}

export function ScheduleView({ lessons, isLoading, isError, error, hasGroup }: ScheduleViewProps) {
  const { t } = useI18n();
  const grouped = useMemo(() => {
    if (!lessons) return new Map();
    return groupLessonsByDate(lessons);
  }, [lessons]);

  if (!hasGroup) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-muted-foreground">
        <CalendarX className="h-12 w-12 mb-3 opacity-40" />
        <p className="text-sm font-medium">{t.selectGroup}</p>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-muted-foreground">
        <Loader2 className="h-8 w-8 animate-spin mb-3" />
        <p className="text-sm">{t.loading}</p>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-destructive">
        <p className="text-sm font-medium">{t.loadError}</p>
        <p className="text-xs mt-1 text-muted-foreground">{error?.message}</p>
      </div>
    );
  }

  if (!lessons || lessons.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-muted-foreground">
        <CalendarX className="h-12 w-12 mb-3 opacity-40" />
        <p className="text-sm font-medium">{t.noLessons}</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {Array.from(grouped.entries()).map(([dateLabel, dayLessons]) => (
        <section key={dateLabel} className="animate-fade-in">
          <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-3 capitalize">
            {dateLabel}
          </h2>
          <div className="space-y-2.5">
            {dayLessons.map((lesson, i) => (
              <LessonCard key={`${lesson.subject}-${lesson.startTime.getTime()}-${i}`} lesson={lesson} />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
