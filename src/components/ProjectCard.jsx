import { memo } from 'react';

// memo: cards that did not change are not re-rendered when the filter or search text changes.
const ProjectCard = memo(({ project, onOpen }) => {
  const { title, category, tags, description } = project;
  return (
    <article className="flex flex-col border-2 border-neutral-300 bg-surface p-5 dark:border-neutral-700 dark:bg-surface-dark">
      <p className="text-sm font-semibold uppercase tracking-wider text-accent dark:text-accent-soft">{category}</p>
      <h3 className="mb-2 text-xl font-extrabold">{title}</h3>
      <ul className="mb-3 flex flex-wrap gap-2" aria-label="Technologies and context">
        {tags.map((tag) => (
          <li key={tag} className="border border-black px-2 py-0.5 text-sm font-semibold dark:border-white">{tag}</li>
        ))}
      </ul>
      <p className="mb-4 line-clamp-4 grow">{description}</p>
      <button
        type="button"
        onClick={() => onOpen(project)}
        className="min-h-11 cursor-pointer self-start rounded border-2 border-accent bg-accent px-4 font-semibold text-white dark:border-accent-soft dark:bg-accent-soft dark:text-black"
      >
        View details
      </button>
    </article>
  );
});
ProjectCard.displayName = 'ProjectCard';

export default ProjectCard;
