import React, { useEffect, useState } from 'react';
import { fetchProjects } from '../api';

export default function Projects(){
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    (async () => {
      try {
        const data = await fetchProjects();
        setProjects(data);
      } catch(e) {
        console.error(e);
      }
    })();
  }, []);

  return (
    <div className="container" id="projects">
      <div className="section-title">Projects</div>
      <div className="projects-list">
        {projects.map((p, idx) => (
          <div className="card project" key={idx}>
            <h3>{p.title}</h3>
            <p>{p.description}</p>
            {p.techStack && <p><strong>Tech:</strong> {p.techStack.join(', ')}</p>}
            {p.link && <a href={p.link} target="_blank" rel="noreferrer">View Project</a>}
          </div>
        ))}
      </div>
    </div>
  )
}
