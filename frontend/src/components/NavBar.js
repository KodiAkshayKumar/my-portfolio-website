import React from 'react';

export default function NavBar(){
  return (
    <div className="navbar container">
      <div className="brand">Akshay</div>
      <div className="navlinks">
        <a href="#about">About</a>
        <a href="#skills">Skills</a>
        <a href="#projects">Projects</a>
        <a href="#contact">Contact</a>
      </div>
    </div>
  );
}
