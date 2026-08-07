import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { resumeData } from '../data/resume';
import './Projects.css';

gsap.registerPlugin(ScrollTrigger);

const Projects = () => {
  const sectionRef = useRef(null);
  const cardsRef = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.projects-header',
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 85%',
          },
        }
      );

      gsap.fromTo(
        '.project-card',
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.15,
          scrollTrigger: {
            trigger: '.projects-grid',
            start: 'top 85%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="projects" ref={sectionRef} id="projects">
      <div className="container">
        <div className="projects-header section-header">
          <span className="section-label">05 / Featured Work</span>
          <h2 className="section-title">Featured Work</h2>
        </div>

        <div className="projects-grid">
          {resumeData.projects.map((project, index) => (
            <article 
              key={index} 
              className="project-card"
              ref={el => cardsRef.current[index] = el}
            >
              <div className="project-index">
                <span className="label text-gold">{String(index + 1).padStart(2, '0')}</span>
              </div>
              <div className="project-content">
                <h3 className="project-title">{project.name}</h3>
                <p className="project-tech">{project.tech}</p>
                <ul className="project-points">
                  {project.points.slice(0, 2).map((point, i) => (
                    <li key={i}>{point}</li>
                  ))}
                </ul>
                <div className="project-links">
                  {project.links.github && (
                    <a href={project.links.github} className="project-link" target="_blank" rel="noopener noreferrer">
                      GitHub →
                    </a>
                  )}
                  {project.links.demo && (
                    <a href={project.links.demo} className="project-link" target="_blank" rel="noopener noreferrer">
                      Live Demo →
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
