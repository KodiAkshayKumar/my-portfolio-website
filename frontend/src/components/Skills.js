import React from 'react';

const skills = ["HTML","CSS","JavaScript","React.js","Node.js","Express.js","MongoDB","AWS"];

export default function Skills(){
  return (
    <div className="container" id="skills">
      <div className="card">
        <div className="section-title">Skills</div>
        <div className="skills-grid">
          {skills.map(s => <div className="skill" key={s}>{s}</div>)}
        </div>
      </div>
    </div>
  )
}
