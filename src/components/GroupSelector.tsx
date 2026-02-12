import { useState, useMemo, useRef, useEffect } from 'react';
import { Input } from '@/components/ui/input';
import { Search, Loader2 } from 'lucide-react';
import { useI18n } from '@/lib/i18n';
import type { Group } from '@/lib/api';

interface GroupSelectorProps {
  groups: Group[];
  isLoading: boolean;
  value: string;
  onChange: (groupNumber: string, gid: number | null) => void;
}

export function GroupSelector({ groups, isLoading, value, onChange }: GroupSelectorProps) {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState(value);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setSearch(value);
  }, [value]);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const filtered = useMemo(() => {
    if (!search) return groups.slice(0, 50);
    return groups.filter((g) => g.gn.includes(search)).slice(0, 50);
  }, [groups, search]);

  const handleSelect = (g: Group) => {
    setSearch(g.gn);
    onChange(g.gn, g.gid);
    setOpen(false);
  };

  return (
    <div ref={ref} className="relative w-full">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder={t.groupPlaceholder}
          className="pl-9 pr-9"
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setOpen(true);
            const match = groups.find((g) => g.gn === e.target.value);
            onChange(e.target.value, match ? match.gid : null);
          }}
          onFocus={() => setOpen(true)}
        />
        {isLoading && (
          <Loader2 className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 animate-spin text-muted-foreground" />
        )}
      </div>

      {open && filtered.length > 0 && (
        <div className="absolute z-50 mt-1 w-full max-h-56 overflow-auto rounded-lg border bg-popover shadow-elevated animate-fade-in">
          {filtered.map((g) => (
            <button
              key={g.gid}
              className="w-full px-3 py-2 text-left text-sm hover:bg-accent transition-colors first:rounded-t-lg last:rounded-b-lg"
              onClick={() => handleSelect(g)}
            >
              <span className="font-medium">{g.gn}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
