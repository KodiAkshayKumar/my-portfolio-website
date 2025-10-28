import React from 'react';

export default function Hero(){
  return (
    <div className="hero container">
      <div className="left">
        <h1>Hi, I’m Akshay — Web Developer</h1>
        <p>
          I build responsive full-stack web applications and intelligent systems.
          I specialize in React.js, Node.js, and building practical solutions that help people.
        </p>
        <p><strong>Skills:</strong> HTML • CSS • JavaScript • React • Node • Express • MongoDB • AWS</p>
      </div>
      <div className="right">
        <div className="card">
          <strong>Open to work</strong>
          <p className="muted">Looking for web dev roles & freelance projects.</p>
        </div>
      </div>
    </div>
  )
}
