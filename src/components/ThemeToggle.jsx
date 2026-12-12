const ThemeToggle = ({ theme, onToggle, className = '' }) => (
  <button
    type="button"
    onClick={onToggle}
    aria-pressed={theme === 'dark'}
    className={`min-h-11 cursor-pointer rounded bg-accent px-3 py-1 font-semibold text-white dark:bg-accent-soft dark:text-black ${className}`}
  >
    {theme === 'dark' ? 'Light mode' : 'Dark mode'}
  </button>
);

export default ThemeToggle;
