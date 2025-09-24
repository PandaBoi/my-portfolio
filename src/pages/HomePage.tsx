import Education from '../components/Education';
import Experience from '../components/Experience';
import Hero from '../components/Hero';
import Projects from '../components/Projects';
import Skills from '../components/Skills';
import ThemeToggle from '../components/ThemeToggle';
import BlogPreview from '../components/blog/BlogPreview';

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
