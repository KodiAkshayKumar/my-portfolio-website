import React from 'react';
import NavBar from './components/NavBar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Internships from './components/Internships';
import Projects from './components/Projects';
import Contact from './components/Contact';

function App(){
  return (
    <div>
      <NavBar />
      <Hero />
      <About />
      <Skills />
      <Internships />
      <Projects />
      <Contact />
      <footer style={{textAlign:'center',padding:20,color:'#6b7280'}}>© {new Date().getFullYear()} Akshay</footer>
    </div>
  );
}

export default App;
