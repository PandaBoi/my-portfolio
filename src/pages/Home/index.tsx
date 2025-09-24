import Education from '../../components/sections/Education';
import Experience from '../../components/sections/Experience';
import Hero from '../../components/layout/Hero';
import Projects from '../../components/sections/Projects';
import Skills from '../../components/sections/Skills';
import ThemeToggle from '../../components/layout/ThemeToggle';
import BlogPreview from '../../components/blog/BlogPreview';

const HomePage = () => {
  return (
    <div className="content-wrapper">
      <Hero />
      <BlogPreview />
      <Experience />
      <Education />
      <Skills />
      <Projects />
      <ThemeToggle />
    </div>
  );
};

export default HomePage;
