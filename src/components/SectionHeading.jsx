const SectionHeading = ({ eyebrow, title }) => (
  <div className="mb-8">
    <p className="font-semibold uppercase tracking-widest text-accent dark:text-accent-soft">{eyebrow}</p>
    <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">{title}</h2>
  </div>
);

export default SectionHeading;
