import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';
import useTheme from './hooks/useTheme';
import { profile } from './data/profile';

const socials = [
  { label: 'GitHub', url: profile.github },
  { label: 'LinkedIn', url: profile.linkedin },
].filter((s) => s.url); // links left empty in data/profile.js are hidden

const App = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <>
      <Navbar theme={theme} onToggleTheme={toggleTheme} />
      <main>
        <Hero name={profile.name} role={profile.role} tagline={profile.tagline} photo={profile.photo} />
        <About />
        <Projects />
        <Contact email={profile.email} phone={profile.phone} />
      </main>
      <Footer name={profile.name} socials={socials} />
    </>
  );
};

export default App;
