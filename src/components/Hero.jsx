const Hero = ({ name, role, tagline, photo }) => (
  <section id="home" className="scroll-mt-20 py-12 sm:py-20">
    <div className="mx-auto grid max-w-5xl items-center gap-10 px-4 sm:px-6 md:grid-cols-[1.4fr_1fr]">
      <div>
        <p className="font-semibold uppercase tracking-widest text-accent dark:text-accent-soft">Hello, I am</p>
        <h1 className="text-5xl font-extrabold leading-none tracking-tight sm:text-7xl">{name}</h1>
        <p className="mt-4 text-lg font-semibold sm:text-xl">{role}</p>
        <p className="mt-3 max-w-prose text-lg text-neutral-700 dark:text-neutral-300">{tagline}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href="#projects"
            className="inline-flex min-h-11 items-center rounded border-2 border-accent bg-accent px-5 font-semibold text-white dark:border-accent-soft dark:bg-accent-soft dark:text-black"
          >
            View my projects
          </a>
          <a
            href="#contact"
            className="inline-flex min-h-11 items-center rounded border-2 border-black px-5 font-semibold dark:border-white"
          >
            Contact me
          </a>
        </div>
      </div>
      <img
        src={photo}
        alt={`Portrait of ${name}`}
        className="w-full max-w-xs justify-self-center border-[3px] border-black shadow-[12px_12px_0_0_var(--color-accent)] md:justify-self-end dark:border-white dark:shadow-[12px_12px_0_0_var(--color-accent-soft)]"
      />
    </div>
  </section>
);

export default Hero;
