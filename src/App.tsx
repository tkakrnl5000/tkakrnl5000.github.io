import { useCallback, useMemo, useState } from 'react';
import { BarcodeRail } from './components/BarcodeRail';
import { FeaturedSection } from './components/FeaturedSection';
import { FilterBar } from './components/FilterBar';
import { Footer } from './components/Footer';
import { GeometricMasthead } from './components/GeometricMasthead';
import { HeroSection } from './components/HeroSection';
import { IntroPreloader } from './components/IntroPreloader';
import { KineticChapter } from './components/KineticChapter';
import { ProjectDetailModal } from './components/ProjectDetailModal';
import { ProjectGrid } from './components/ProjectGrid';
import { StickyHeader } from './components/StickyHeader';
import { categories, featuredProjects, projects } from './data/projects';
import { useProjectUrlSync } from './hooks/useProjectUrlSync';
import { useSmoothScroll } from './hooks/useSmoothScroll';
import type { StatusFilter } from './types/project';

export function App() {
  const { activeProject, openProject, closeProject } = useProjectUrlSync(projects);
  const scrollTo = useSmoothScroll(activeProject !== null);

  const [category, setCategory] = useState<string | null>(null);
  const [status, setStatus] = useState<StatusFilter>('all');
  const [query, setQuery] = useState('');

  const keyword = query.trim().toLocaleLowerCase('ko');
  const isFiltered = category !== null || status !== 'all' || keyword !== '';

  const visibleProjects = useMemo(
    () =>
      projects.filter((project) => {
        if (category !== null && project.category !== category) return false;
        if (status !== 'all' && project.status !== status) return false;
        if (keyword === '') return true;
        return [project.title, project.summary, project.description, project.category].some((text) =>
          text.toLocaleLowerCase('ko').includes(keyword),
        );
      }),
    [category, status, keyword],
  );

  const resetFilters = useCallback(() => {
    setCategory(null);
    setStatus('all');
    setQuery('');
  }, []);

  return (
    <>
      <a className="skip-link" href="#main">
        본문으로 건너뛰기
      </a>
      <IntroPreloader />
      <BarcodeRail />
      <StickyHeader
        total={projects.length}
        visible={visibleProjects.length}
        isFiltered={isFiltered}
        onNavigate={scrollTo}
      />

      <div className="shell">
        <GeometricMasthead />
        <main id="main" tabIndex={-1}>
          <HeroSection projects={projects} onOpen={openProject} onNavigate={scrollTo} />
          <FeaturedSection projects={featuredProjects} onOpen={openProject} />
          <section className="section" aria-labelledby="archive-title">
            <FilterBar
              categories={categories}
              category={category}
              status={status}
              query={query}
              total={projects.length}
              visible={visibleProjects.length}
              onCategoryChange={setCategory}
              onStatusChange={setStatus}
              onQueryChange={setQuery}
            />
            <ProjectGrid
              projects={visibleProjects}
              isFiltered={isFiltered}
              onOpen={openProject}
              onReset={resetFilters}
            />
          </section>
          <KineticChapter />
        </main>
        <Footer onNavigate={scrollTo} />
      </div>

      <ProjectDetailModal
        project={activeProject}
        projects={projects}
        onClose={closeProject}
        onSelect={openProject}
      />
    </>
  );
}
