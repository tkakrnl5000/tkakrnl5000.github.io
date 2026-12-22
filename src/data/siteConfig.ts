import type { ProjectStatus } from '../types/project';

export const siteConfig = {
  brand: 'Isu',
  descriptor: 'AI로 만든 웹 사이트 아카이브',
  kinetic: {
    letters: ['Y', 'a', 'n', 'g'],
    caption: 'AI로 완성한 웹 실험의 기록',
  },
  navigation: [
    { id: 'featured', label: '대표작' },
    { id: 'archive', label: '아카이브' },
    { id: 'kinetic', label: 'Y a n g' },
  ],
  copyright: '© 2026 Isu',
} as const;

export const statusLabels: Record<ProjectStatus, string> = {
  live: 'Live',
  experiment: '실험작',
  wip: '제작 중',
};
