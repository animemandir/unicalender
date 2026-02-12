import { useState, useCallback, useEffect } from 'react';
import { addDays } from 'date-fns';
import { GraduationCap } from 'lucide-react';
import { GroupSelector } from '@/components/GroupSelector';
import { WeekNavigator } from '@/components/WeekNavigator';
import { DateQuickSelect } from '@/components/DateQuickSelect';
import { ScheduleView } from '@/components/ScheduleView';
import { LanguageToggle } from '@/components/LanguageToggle';
import { InstallPrompt } from '@/components/InstallPrompt';
import { Footer } from '@/components/Footer';
import { useGroups } from '@/hooks/useGroups';
import { useSchedule } from '@/hooks/useSchedule';
import { useI18n } from '@/lib/i18n';

const now = new Date();

const STORAGE_KEY = 'kgmu-group';

function loadSavedGroup(): { gn: string; gid: number } | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {}
  return null;
}

const Index = () => {
  const { t } = useI18n();
  const saved = loadSavedGroup();
  const [groupNumber, setGroupNumber] = useState(saved?.gn ?? '');
  const [gid, setGid] = useState<number | null>(saved?.gid ?? null);
  const [weekStart, setWeekStart] = useState(() => new Date(now.getFullYear(), now.getMonth(), now.getDate()));
  const [weekEnd, setWeekEnd] = useState(() => {
    const end = addDays(new Date(now.getFullYear(), now.getMonth(), now.getDate()), 2);
    end.setHours(23, 59, 59);
    return end;
  });

  const { data: groups = [], isLoading: groupsLoading } = useGroups();
  const { data: lessons, isLoading, isError, error } = useSchedule(gid, weekStart, weekEnd);

  const handleGroupChange = useCallback((gn: string, newGid: number | null) => {
    setGroupNumber(gn);
    setGid(newGid);
    if (newGid !== null) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ gn, gid: newGid }));
    }
  }, []);

  const handleWeekChange = useCallback((start: Date, end: Date) => {
    setWeekStart(start);
    setWeekEnd(end);
  }, []);

  const handleQuickDate = useCallback((start: Date, end: Date) => {
    setWeekStart(start);
    setWeekEnd(end);
  }, []);

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-card/80 backdrop-blur-lg border-b shadow-soft">
        <div className="max-w-2xl mx-auto px-4 py-3">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2.5">
              <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
                <GraduationCap className="h-4.5 w-4.5 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-base font-bold leading-tight">{t.appTitle}</h1>
                <p className="text-[11px] text-muted-foreground leading-tight">{t.appSubtitle}</p>
              </div>
            </div>
            <LanguageToggle />
          </div>

          <div className="space-y-2.5">
            <GroupSelector
              groups={groups}
              isLoading={groupsLoading}
              value={groupNumber}
              onChange={handleGroupChange}
            />
            <DateQuickSelect onSelect={handleQuickDate} />
            <WeekNavigator weekStart={weekStart} onChange={handleWeekChange} />
            <InstallPrompt />
          </div>
        </div>
      </header>

      {/* Legend */}
      {gid !== null && lessons && lessons.length > 0 && (
        <div className="max-w-2xl mx-auto px-4 pt-4">
          <div className="flex flex-wrap gap-3 text-xs text-muted-foreground">
            <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-sm bg-lecture" /> {t.legend.lecture}</span>
            <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-sm bg-practical" /> {t.legend.practical}</span>
            <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-sm bg-seminar" /> {t.legend.cycle}</span>
          </div>
        </div>
      )}

      {/* Schedule */}
      <main className="max-w-2xl mx-auto px-4 py-4 pb-8 flex-1">
        <ScheduleView
          lessons={lessons}
          isLoading={isLoading}
          isError={isError}
          error={error}
          hasGroup={gid !== null}
        />
      </main>

      <Footer />
    </div>
  );
};

export default Index;
