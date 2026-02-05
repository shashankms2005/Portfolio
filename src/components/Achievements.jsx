import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { resumeData } from '../data/resume';
import './Achievements.css';

gsap.registerPlugin(ScrollTrigger);

const Achievements = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.achievements-header',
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
        '.achievement-card',
        { opacity: 0, y: 40, scale: 0.95 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.6,
          stagger: 0.15,
          scrollTrigger: {
            trigger: '.achievements-grid',
            start: 'top 75%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="achievements" ref={sectionRef} id="achievements">
      <div className="container">
        <div className="achievements-header section-header">
          <span className="section-label">05 / Achievements</span>
          <h2 className="section-title">Recognition & Awards</h2>
        </div>

        <div className="achievements-grid">
          {resumeData.achievements.map((achievement, index) => (
            <div key={index} className={`achievement-card ${achievement.image ? 'has-flip' : ''}`}>
              <div className="achievement-card-inner">
                <div className="achievement-card-front">
                  <div className="achievement-icon">🏆</div>
                  <div className="achievement-content">
                    <h3 className="achievement-title">{achievement.title}</h3>
                    <p className="achievement-org text-gold">{achievement.org}</p>
                    <p className="achievement-desc">{achievement.desc}</p>
                  </div>
                </div>
                {achievement.image && (
                  <div className="achievement-card-back">
                    <img src={achievement.image} alt={achievement.title} />
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Achievements;
