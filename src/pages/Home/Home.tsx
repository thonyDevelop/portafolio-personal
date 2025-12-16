import React from 'react';
import Hero from '../../organisms/Hero/Hero';
import About from '../../organisms/About/About';
import Skills from '../../organisms/Skills/Skills';
import Experience from '../../organisms/Experience/Experience';
import Projects from '../../organisms/Projects/Projects';
import Contact from '../../organisms/Contact/Contact';

const Home: React.FC = () => {
  return (
    <>
      <Hero />
      <About />
      <Skills />
      <Experience />
      <Projects />
      <Contact />
    </>
  );
};

export default Home;

