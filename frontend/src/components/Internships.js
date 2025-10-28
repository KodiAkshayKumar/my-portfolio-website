import React from 'react';

const internships = [
  { company: "SkillDzire", role: "Web Developer Intern" },
  { company: "AIMERS", role: "Artificial Intelligence Intern" }
];

export default function Internships(){
  return (
    <div className="container" id="internships">
      <div className="card">
        <div className="section-title">Internships</div>
        <ul>
          {internships.map(i => <li key={i.company}><strong>{i.company}</strong> — {i.role}</li>)}
        </ul>
      </div>
    </div>
  )
}
