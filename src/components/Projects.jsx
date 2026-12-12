import { useState, useMemo, useCallback } from 'react';
import SectionHeading from './SectionHeading';
import ProjectCard from './ProjectCard';
import ProjectModal from './ProjectModal';
import { projects, projectCategories } from '../data/projects';

const Projects = () => {
  const [category, setCategory] = useState('All');
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState(null);

  // Recomputed only when the category or search text changes.
  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((p) => {
      const matchesCategory = category === 'All' || p.category === category;
      const matchesQuery = !q || [p.title, p.description, ...p.tags].join(' ').toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [category, query]);

  const openProject = useCallback((project) => setSelected(project), []);
  const closeProject = useCallback(() => setSelected(null), []);

  return (
    <section id="projects" className="scroll-mt-16 py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <SectionHeading eyebrow="Projects" title="Things I have built" />

        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div role="group" aria-label="Filter projects by category" className="flex flex-wrap gap-2">
            {projectCategories.map((c) => (
              <button
                key={c}
                type="button"
                aria-pressed={category === c}
                onClick={() => setCategory(c)}
                className={`min-h-11 cursor-pointer rounded border-2 border-black px-4 font-semibold dark:border-white ${
                  category === c ? 'bg-black text-white dark:bg-white dark:text-black' : 'bg-transparent'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
          <label className="grid gap-1 font-semibold sm:w-64">
            Search projects
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Try React or MySQL"
              className="min-h-11 w-full rounded border-2 border-black bg-white p-2 font-normal dark:border-white dark:bg-black"
            />
          </label>
        </div>

        <p className="mb-4 text-sm font-semibold text-neutral-600 dark:text-neutral-400" role="status">
          Showing {visible.length} of {projects.length} projects
        </p>

        {visible.length === 0 ? (
          <p className="border-2 border-dashed border-neutral-400 p-6">No projects match your search. Try another keyword or category.</p>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2">
            {visible.map((project) => (
              <ProjectCard key={project.id} project={project} onOpen={openProject} />
            ))}
          </div>
        )}

      </div>
      <ProjectModal project={selected} onClose={closeProject} />
    </section>
  );
};

export default Projects;
