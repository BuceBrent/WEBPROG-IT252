const Footer = ({ name, socials }) => (
  <footer className="border-t-2 border-neutral-300 px-4 py-8 text-center dark:border-neutral-700">
    <ul className="mb-3 flex flex-wrap justify-center gap-6">
      {socials.map(({ label, url }) => (
        <li key={label}>
          <a href={url} target="_blank" rel="noreferrer" className="font-semibold text-accent underline dark:text-accent-soft">
            {label}
          </a>
        </li>
      ))}
    </ul>
    <p className="text-neutral-600 dark:text-neutral-400">&copy; {new Date().getFullYear()} {name}. All rights reserved.</p>
  </footer>
);

export default Footer;
