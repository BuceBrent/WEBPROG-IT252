import SectionHeading from './SectionHeading';
import Skills from './Skills';
import { facts, interests } from '../data/profile';
import { skillGroups } from '../data/skills';

const About = () => (
  <section id="about" className="scroll-mt-16 bg-surface py-16 dark:bg-surface-dark">
    <div className="mx-auto max-w-5xl px-4 sm:px-6">
      <SectionHeading eyebrow="About" title="A little about me" />
      <div className="grid gap-10 md:grid-cols-2">
        <div>
          <p className="mb-4 max-w-prose text-lg">
            I am an IT student who enjoys exploring new technology and developing new skills. In WEBPROG, I built websites with
            HTML and CSS, an expense tracker with JavaScript, and a website wireframe in Figma, and I am now learning to build
            modern interfaces with React.
          </p>
          <p className="mb-4 max-w-prose text-lg">Outside of school, I enjoy:</p>
          <ul className="list-disc space-y-1 pl-6">
            {interests.map((interest) => <li key={interest}>{interest}</li>)}
          </ul>
        </div>
        <dl className="grid content-start gap-3">
          {facts.map(({ label, value }) => (
            <div key={label} className="border-l-[6px] border-accent bg-white px-4 py-2 dark:border-accent-soft dark:bg-black">
              <dt className="text-sm font-semibold text-neutral-600 dark:text-neutral-400">{label}</dt>
              <dd className="font-semibold">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
      <Skills groups={skillGroups} />
    </div>
  </section>
);

export default About;