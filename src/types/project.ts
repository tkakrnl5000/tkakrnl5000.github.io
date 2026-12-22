export type ProjectStatus = 'live' | 'experiment' | 'wip';

export interface Project {
  /** 주소(?site=slug)와 key로 쓰이는 고유한 영문 식별자 */
  slug: string;
  title: string;
  category: string;
  status: ProjectStatus;
  /** "YYYY.MM" 형식 */
  createdAt: string;
  featured: boolean;
  /** public 폴더 기준 경로. 비우면 타이포그래피 플레이스홀더가 표시됩니다. */
  thumbnail?: string;
  /** 공개 주소. 없으면 상세 모달에 외부 버튼 대신 로컬 아카이브 안내가 표시됩니다. */
  url?: string;
  /** 상세 모달의 외부 링크 버튼 문구. 기본값은 '사이트 방문하기 ↗' */
  urlLabel?: string;
  summary: string;
  description: string;
}

/** 목록 순서에서 계산한 두 자리 번호("01")가 붙은 프로젝트 */
export interface IndexedProject extends Project {
  index: string;
}

export type StatusFilter = ProjectStatus | 'all';
