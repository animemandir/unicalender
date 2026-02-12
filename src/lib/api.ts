const CORS_PROXY = 'https://cors.animem.workers.dev/';
const BASE_URL = 'https://calendar.kazangmu.org';

export interface Group {
  gn: string;
  gid: number;
}

export interface LessonRaw {
  DN: string;
  DTS: number;
  DTE: number;
  TP: number;
  TN: string;
  LN: string;
  LA: string;
  RN: string;
  SGID: number;
  LT?: number;
}

export interface Lesson {
  subject: string;
  startTime: Date;
  endTime: Date;
  type: LessonType;
  typeCode: number;
  teacherPosition: number;
  teacher: string;
  location: string;
  address: string;
  room: string;
  subgroup: number;
}

export type LessonType = 'lecture' | 'practical' | 'cycle' | 'unknown';

export function getLessonType(code: number): LessonType {
  switch (code) {
    case 102: return 'lecture';
    case 103: return 'practical';
    case 104: return 'cycle';
    default: return 'unknown';
  }
}

/** Convert a UTC timestamp to Moscow time (UTC+3) */
function toMoscowTime(timestamp: number): Date {
  // timestamp is unix seconds; create date and shift to UTC+3
  const date = new Date(timestamp * 1000);
  // Get UTC time and add 3 hours for Moscow
  const moscowOffset = 3 * 60 * 60 * 1000;
  const utcMs = date.getTime() + date.getTimezoneOffset() * 60 * 1000;
  return new Date(utcMs + moscowOffset);
}

async function apiCall<T>(endpoint: string, payload?: unknown): Promise<T> {
  const url = `${CORS_PROXY}${BASE_URL}${endpoint}`;
  const res = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
    },
    body: payload ? JSON.stringify(payload) : undefined,
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`API error ${res.status}: ${text}`);
  }

  return res.json();
}

export async function fetchGroups(): Promise<Group[]> {
  const res = await apiCall<{ data: Group[] }>('/api/groups/list');
  return (res.data || []).sort((a, b) =>
    a.gn.localeCompare(b.gn, undefined, { numeric: true, sensitivity: 'base' })
  );
}

export async function fetchSchedule(gid: number, startDate: Date, endDate: Date): Promise<Lesson[]> {
  const sdt = Math.floor(startDate.getTime() / 1000);
  const edt = Math.floor(endDate.getTime() / 1000);

  const res = await apiCall<{ data: LessonRaw[] }>('/api/student/calendar', { gid, sdt, edt });

  return (res.data || []).map((item) => ({
    subject: item.DN || 'Без названия',
    startTime: toMoscowTime(item.DTS),
    endTime: toMoscowTime(item.DTE),
    type: getLessonType(item.LT ?? item.TP),
    typeCode: item.LT ?? item.TP,
    teacherPosition: item.TP,
    teacher: item.TN || '',
    location: item.LN || '',
    address: item.LA || '',
    room: item.RN || '',
    subgroup: item.SGID,
  })).sort((a, b) => a.startTime.getTime() - b.startTime.getTime());
}

export function groupLessonsByDate(lessons: Lesson[]): Map<string, Lesson[]> {
  const map = new Map<string, Lesson[]>();
  for (const lesson of lessons) {
    const key = lesson.startTime.toLocaleDateString('ru-RU', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
    if (!map.has(key)) map.set(key, []);
    map.get(key)!.push(lesson);
  }
  return map;
}
