import { useQuery } from '@tanstack/react-query';
import { fetchGroups, type Group } from '@/lib/api';
import { useMemo } from 'react';

export function useGroups() {
  const query = useQuery({
    queryKey: ['groups'],
    queryFn: fetchGroups,
    staleTime: 1000 * 60 * 30, // cache 30 min
    gcTime: 1000 * 60 * 60,
  });

  const groupMap = useMemo(() => {
    const map = new Map<string, number>();
    if (query.data) {
      for (const g of query.data) {
        map.set(g.gn, g.gid);
      }
    }
    return map;
  }, [query.data]);

  return { ...query, groupMap };
}
