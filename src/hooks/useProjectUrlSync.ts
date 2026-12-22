import { useCallback, useEffect, useMemo, useState } from 'react';
import type { IndexedProject } from '../types/project';

const PARAM = 'site';

export function readSiteParam(): string | null {
  return new URLSearchParams(window.location.search).get(PARAM);
}

/** 공유용 전체 주소를 만듭니다. */
export function buildProjectLink(slug: string): string {
  const link = new URL(window.location.pathname, window.location.origin);
  link.searchParams.set(PARAM, slug);
  return link.href;
}

function writeSiteParam(slug: string | null): void {
  const next = new URL(window.location.href);
  if (slug) next.searchParams.set(PARAM, slug);
  else next.searchParams.delete(PARAM);
  if (next.href !== window.location.href) {
    window.history.replaceState(window.history.state, '', next);
  }
}

interface ProjectUrlSync {
  activeProject: IndexedProject | null;
  openProject: (slug: string) => void;
  closeProject: () => void;
}

/** 열려 있는 프로젝트를 ?site=slug 쿼리와 동기화합니다. */
export function useProjectUrlSync(projects: IndexedProject[]): ProjectUrlSync {
  const [slug, setSlug] = useState<string | null>(readSiteParam);

  const activeProject = useMemo(
    () => projects.find((project) => project.slug === slug) ?? null,
    [projects, slug],
  );

  // 존재하지 않는 slug로 들어온 경우의 쿼리도 여기서 정리됩니다.
  useEffect(() => {
    writeSiteParam(activeProject?.slug ?? null);
  }, [activeProject]);

  useEffect(() => {
    const syncFromUrl = () => setSlug(readSiteParam());
    window.addEventListener('popstate', syncFromUrl);
    return () => window.removeEventListener('popstate', syncFromUrl);
  }, []);

  const openProject = useCallback((next: string) => setSlug(next), []);
  const closeProject = useCallback(() => setSlug(null), []);

  return { activeProject, openProject, closeProject };
}
