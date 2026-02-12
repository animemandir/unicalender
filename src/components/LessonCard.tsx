import type { Lesson } from '@/lib/api';
import { useI18n } from '@/lib/i18n';
import { format } from 'date-fns';
import { Clock, MapPin, User, BookOpen } from 'lucide-react';

interface LessonCardProps {
  lesson: Lesson;
}

const typeClass: Record<string, string> = {
  lecture: 'lesson-lecture',
  practical: 'lesson-practical',
  cycle: 'lesson-seminar',
  unknown: 'lesson-unknown',
};

export function LessonCard({ lesson }: LessonCardProps) {
  const { t } = useI18n();
  const duration = Math.round((lesson.endTime.getTime() - lesson.startTime.getTime()) / 60000);
  const typeLabel = t.lessonTypes[lesson.type] || t.lessonTypes.unknown;
  const positionLabel = (t.teacherPositions as Record<number, string>)[lesson.teacherPosition] || '';

  return (
    <div className={`rounded-lg p-3.5 ${typeClass[lesson.type] || 'lesson-unknown'} animate-fade-in`}>
      <div className="flex items-start justify-between gap-2 mb-2">
        <h3 className="font-semibold text-sm leading-tight">{lesson.subject}</h3>
        <span className="shrink-0 text-xs font-medium px-2 py-0.5 rounded-full bg-background/60 backdrop-blur-sm">
          {typeLabel}
        </span>
      </div>

      <div className="grid gap-1.5 text-xs text-foreground/75">
        <div className="flex items-center gap-1.5">
          <Clock className="h-3.5 w-3.5 shrink-0" />
          <span>
            {format(lesson.startTime, 'HH:mm')} – {format(lesson.endTime, 'HH:mm')}
            <span className="text-muted-foreground ml-1">({duration} {t.min})</span>
          </span>
        </div>

        {lesson.teacher && (
          <div className="flex items-center gap-1.5">
            <User className="h-3.5 w-3.5 shrink-0" />
            <span>
              {positionLabel ? `${positionLabel} — ` : ''}{lesson.teacher}
            </span>
          </div>
        )}

        {(lesson.location || lesson.room) && (
          <div className="flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5 shrink-0" />
            <span>
              {[lesson.location, lesson.room].filter(Boolean).join(', ')}
            </span>
          </div>
        )}

        {lesson.subgroup > 0 && (
          <div className="flex items-center gap-1.5">
            <BookOpen className="h-3.5 w-3.5 shrink-0" />
            <span>{t.subgroup} {lesson.subgroup}</span>
          </div>
        )}
      </div>
    </div>
  );
}
