import { createContext, useContext } from 'react';

export type Lang = 'ru' | 'en';

export const translations = {
  ru: {
    appTitle: 'Расписание КГМУ',
    appSubtitle: 'Казанский ГМУ',
    groupPlaceholder: 'Номер группы (напр. 1325)',
    selectGroup: 'Выберите группу для просмотра расписания',
    loading: 'Загрузка расписания…',
    loadError: 'Ошибка загрузки',
    noLessons: 'Нет занятий на выбранный период',
    today: 'Сегодня',
    tomorrow: 'Завтра',
    week: 'Неделя',
    min: 'мин',
    subgroup: 'Подгруппа',
    madeWith: 'Made with ❤️ by',
    reportErrors: 'Сообщить об ошибке',
    installApp: 'Установить приложение',
    install: 'Установить',
    lessonTypes: {
      lecture: 'Лекция',
      practical: 'Практика',
      cycle: 'Цикл',
      unknown: 'Другое',
    },
    teacherPositions: {
      10: 'Ассистент',
      11: 'Преподаватель',
      12: 'Ст. преподаватель',
      13: 'Доцент',
      14: 'Профессор',
    },
    legend: {
      lecture: 'Лекция',
      practical: 'Практика',
      cycle: 'Цикл',
    },
  },
  en: {
    appTitle: 'KSMU Schedule',
    appSubtitle: 'Kazan State Medical University',
    groupPlaceholder: 'Group number (e.g. 1325)',
    selectGroup: 'Select a group to view schedule',
    loading: 'Loading schedule…',
    loadError: 'Loading error',
    noLessons: 'No classes for selected period',
    today: 'Today',
    tomorrow: 'Tomorrow',
    week: 'Week',
    min: 'min',
    subgroup: 'Subgroup',
    madeWith: 'Made with ❤️ by',
    reportErrors: 'Report errors',
    installApp: 'Install App',
    install: 'Install',
    lessonTypes: {
      lecture: 'Lecture',
      practical: 'Practical',
      cycle: 'Cycle',
      unknown: 'Other',
    },
    teacherPositions: {
      10: 'Assistant',
      11: 'Lecturer',
      12: 'Senior Lecturer',
      13: 'Docent',
      14: 'Professor',
    },
    legend: {
      lecture: 'Lecture',
      practical: 'Practical',
      cycle: 'Cycle',
    },
  },
} as const;

export type Translations = {
  appTitle: string;
  appSubtitle: string;
  groupPlaceholder: string;
  selectGroup: string;
  loading: string;
  loadError: string;
  noLessons: string;
  today: string;
  tomorrow: string;
  week: string;
  min: string;
  subgroup: string;
  madeWith: string;
  reportErrors: string;
  installApp: string;
  install: string;
  lessonTypes: Record<string, string>;
  teacherPositions: Record<number, string>;
  legend: Record<string, string>;
};

export interface I18nContextValue {
  lang: Lang;
  t: Translations;
  setLang: (lang: Lang) => void;
}

export const I18nContext = createContext<I18nContextValue>({
  lang: 'ru',
  t: translations.ru,
  setLang: () => {},
});

export function useI18n() {
  return useContext(I18nContext);
}
