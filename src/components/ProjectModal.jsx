import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';

// Details popup. A portal renders it into #modal-root, outside the main app tree.
const ProjectModal = ({ project, onClose }) => {
  const closeRef = useRef(null);

  useEffect(() => {
    if (!project) return undefined;
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden'; // stop the page scrolling behind the popup
    closeRef.current?.focus();
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [project, onClose]);

  if (!project) return null;
  const { title, category, tags, description, image, links } = project;
  const activeLinks = links.filter(({ url }) => url);

  return createPortal(
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        onClick={(e) => e.stopPropagation()}
        className="max-h-[90dvh] w-full max-w-xl overflow-y-auto border-[3px] border-accent bg-white p-6 text-black dark:border-accent-soft dark:bg-black dark:text-white"
      >
        {image && (
          <img src={image} alt={`${title} preview`} className="mb-4 h-auto w-full border-2 border-black dark:border-white" />
        )}
        <p className="text-sm font-semibold uppercase tracking-wider text-accent dark:text-accent-soft">{category}</p>
        <h3 id="project-modal-title" className="mb-3 text-2xl font-extrabold">{title}</h3>
        <ul className="mb-4 flex flex-wrap gap-2">
          {tags.map((tag) => (
            <li key={tag} className="border border-black px-2 py-0.5 text-sm font-semibold dark:border-white">{tag}</li>
          ))}
        </ul>
        <p className="mb-4">{description}</p>
        <div className="flex flex-wrap gap-3">
          {activeLinks.map(({ label, url }) => (
            <a
              key={url}
              href={url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-11 items-center rounded border-2 border-accent bg-accent px-5 font-semibold text-white dark:border-accent-soft dark:bg-accent-soft dark:text-black"
            >
              {label}
            </a>
          ))}
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            className="min-h-11 cursor-pointer rounded border-2 border-black px-5 font-semibold dark:border-white"
          >
            Close
          </button>
        </div>
      </div>
    </div>,
    document.getElementById('modal-root')
  );
};

export default ProjectModal;