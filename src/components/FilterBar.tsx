import { useRef, type KeyboardEvent } from 'react';
import { statusLabels } from '../data/siteConfig';
import type { StatusFilter } from '../types/project';

export const RESULTS_ID = 'archive-results';

const STATUS_OPTIONS: { value: StatusFilter; label: string }[] = [
  { value: 'all', label: '전체' },
  { value: 'live', label: statusLabels.live },
  { value: 'experiment', label: statusLabels.experiment },
  { value: 'wip', label: statusLabels.wip },
];

/** 방향키, Home, End로 묶음 안의 다음 항목을 선택하고 초점을 옮깁니다. */
function moveSelection(event: KeyboardEvent<HTMLElement>): void {
  const items = [...event.currentTarget.querySelectorAll<HTMLButtonElement>('button')];
  const current = items.findIndex((item) => item === document.activeElement);
  if (current === -1) return;

  let next: number;
  switch (event.key) {
    case 'ArrowRight':
    case 'ArrowDown':
      next = (current + 1) % items.length;
      break;
    case 'ArrowLeft':
    case 'ArrowUp':
      next = (current - 1 + items.length) % items.length;
      break;
    case 'Home':
      next = 0;
      break;
    case 'End':
      next = items.length - 1;
      break;
    default:
      return;
  }
  event.preventDefault();
  items[next]?.focus();
  items[next]?.click();
}

interface FilterBarProps {
  categories: string[];
  category: string | null;
  status: StatusFilter;
  query: string;
  total: number;
  visible: number;
  onCategoryChange: (category: string | null) => void;
  onStatusChange: (status: StatusFilter) => void;
  onQueryChange: (query: string) => void;
}

export function FilterBar({
  categories,
  category,
  status,
  query,
  total,
  visible,
  onCategoryChange,
  onStatusChange,
  onQueryChange,
}: FilterBarProps) {
  const searchRef = useRef<HTMLInputElement>(null);
  const tabs = [{ value: null, label: '전체' }, ...categories.map((name) => ({ value: name, label: name }))];

  return (
    <div className="filter">
      <h2 id="archive-title" className="section-title">
        전체 아카이브{' '}
        <span className="section-title-serif" lang="en">
          Archive
        </span>
      </h2>

      <div className="filter-bar">
        <div
          className="segments segments--category"
          role="tablist"
          aria-label="카테고리"
          onKeyDown={moveSelection}
        >
          {tabs.map(({ value, label }) => {
            const isSelected = value === category;
            return (
              <button
                key={label}
                type="button"
                role="tab"
                className="segment"
                aria-selected={isSelected}
                aria-controls={RESULTS_ID}
                tabIndex={isSelected ? 0 : -1}
                onClick={() => onCategoryChange(value)}
              >
                {label}
              </button>
            );
          })}
        </div>

        <div className="filter-row">
          <div
            className="segments segments--status"
            role="radiogroup"
            aria-label="상태"
            onKeyDown={moveSelection}
          >
            {STATUS_OPTIONS.map(({ value, label }) => {
              const isChecked = value === status;
              return (
                <button
                  key={value}
                  type="button"
                  role="radio"
                  className="segment"
                  aria-checked={isChecked}
                  tabIndex={isChecked ? 0 : -1}
                  onClick={() => onStatusChange(value)}
                >
                  {label}
                </button>
              );
            })}
          </div>

          <div className="filter-search" role="search">
            <input
              ref={searchRef}
              type="search"
              className="filter-input"
              aria-label="사이트 이름, 설명, 카테고리 검색"
              placeholder="사이트 이름, 설명, 카테고리 검색"
              autoComplete="off"
              enterKeyHint="search"
              value={query}
              onChange={(event) => onQueryChange(event.target.value)}
            />
            {query !== '' && (
              <button
                type="button"
                className="filter-clear text-link"
                onClick={() => {
                  onQueryChange('');
                  searchRef.current?.focus();
                }}
              >
                지우기
              </button>
            )}
          </div>

          <p className="filter-count" aria-live="polite">
            {`총 ${total}개 중 ${visible}개`}
          </p>
        </div>
      </div>
    </div>
  );
}
