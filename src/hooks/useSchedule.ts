import { useQuery } from '@tanstack/react-query';
import { fetchSchedule } from '@/lib/api';

export function useSchedule(gid: number | null, startDate: Date, endDate: Date) {
  return useQuery({
    queryKey: ['schedule', gid, startDate.toISOString(), endDate.toISOString()],
    queryFn: () => fetchSchedule(gid!, startDate, endDate),
    enabled: gid !== null,
    staleTime: 1000 * 60 * 5,
  });
}
