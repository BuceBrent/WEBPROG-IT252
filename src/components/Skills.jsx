const Skills = ({ groups }) => (
  <div className="mt-12">
    <h3 className="mb-4 text-2xl font-extrabold">Skills & tech stack</h3>
    <div className="grid gap-5 sm:grid-cols-2">
      {groups.map(({ title, skills }) => (
        <div key={title} className="border-2 border-neutral-300 bg-surface p-5 dark:border-neutral-700 dark:bg-surface-dark">
          <h4 className="mb-3 font-extrabold text-accent dark:text-accent-soft">{title}</h4>
          <ul className="flex flex-wrap gap-2">
            {skills.map((skill) => (
              <li key={skill} className="border-2 border-black px-2.5 py-0.5 text-sm font-semibold dark:border-white">
                {skill}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  </div>
);

export default Skills;
