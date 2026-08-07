import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { resumeData } from '../data/resume';
import './Experience.css';

gsap.registerPlugin(ScrollTrigger);

const Experience = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.experience-header',
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
          },
        }
      );

      gsap.fromTo(
        '.timeline-line',
        { scaleY: 0 },
        {
          scaleY: 1,
          scrollTrigger: {
            trigger: '.timeline',
            start: 'top 70%',
            end: 'bottom 30%',
            scrub: true,
          },
        }
      );

      gsap.fromTo(
        '.timeline-item',
        { opacity: 0, x: -50 },
        {
          opacity: 1,
          x: 0,
          duration: 0.8,
          stagger: 0.3,
          scrollTrigger: {
            trigger: '.timeline',
            start: 'top 70%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="experience" ref={sectionRef} id="experience">
      <div className="container">
        <div className="experience-header section-header">
          <span className="section-label">03 / Professional Journey</span>
          <h2 className="section-title">Professional Journey</h2>
        </div>

        <div className="timeline">
          <div className="timeline-line"></div>
          {resumeData.experience.map((exp, index) => (
            <div key={index} className="timeline-item">
              <div className="timeline-dot"></div>
              <div className="timeline-content">
                <div className="timeline-header">
                  <div className="timeline-company-brand">
                    <a 
                      href={exp.website} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="timeline-logo"
                    >
                      <img src={exp.logo} alt={exp.company} />
                    </a>
                    <div className="timeline-company-info">
                      <a 
                        href={exp.website} 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="timeline-company"
                      >
                        {exp.company} <span className="link-arrow">↗</span>
                      </a>
                      <span className="timeline-overall-date">{exp.duration}</span>
                    </div>
                  </div>
                </div>

                <div className="company-roles-container">
                  {exp.roles.map((role, rIdx) => (
                    <div key={rIdx} className="role-section">
                      {rIdx > 0 && <div className="role-divider"></div>}
                      <div className="role-header">
                        <h4 className="role-title">{role.title}</h4>
                        <span className="role-date">{role.duration}</span>
                      </div>
                      <ul className="timeline-points">
                        {role.points.map((point, i) => (
                          <li key={i}>{point}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
