import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { resumeData } from '../data/resume';
import './Achievements.css';

gsap.registerPlugin(ScrollTrigger);

const Achievements = () => {
  const sectionRef = useRef(null);
  const [flippedCards, setFlippedCards] = useState({});
  const [hintVisible, setHintVisible] = useState(false);
  const timerRef = useRef(null);

  const toggleFlip = (index) => {
    setHintVisible(false); // Hide hint immediately when user taps
    setFlippedCards((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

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
            start: 'top 85%',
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
            trigger: sectionRef.current,
            start: 'top 85%',
            onEnter: () => {
              // Show hint when entering section
              setHintVisible(true);
              
              if (timerRef.current) clearTimeout(timerRef.current);
              
              // Auto-hide hint after 3.5 seconds
              timerRef.current = setTimeout(() => {
                setHintVisible(false);
              }, 3500);

              // Teaser flip peek animation
              gsap.to('.achievement-card.has-flip .achievement-card-inner', {
                rotateY: 45,
                duration: 0.6,
                yoyo: true,
                repeat: 1,
                ease: 'power2.inOut',
                delay: 0.5,
                onComplete: () => {
                  gsap.set('.achievement-card.has-flip .achievement-card-inner', { clearProps: 'transform' });
                },
              });
            },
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
          <span className="section-label">04 / Recognition & Rewards</span>
          <h2 className="section-title">Recognition & Rewards</h2>
        </div>

        <div className={`section-flip-hint ${hintVisible ? 'visible' : ''}`}>
          <span className="hint-icon">🔄</span>
          <span className="hint-text">Tap cards to view photo</span>
        </div>

        <div className="achievements-grid">
          {resumeData.achievements.map((achievement, index) => {
            const hasImage = Boolean(achievement.image);
            const isFlipped = Boolean(flippedCards[index]);

            return (
              <div
                key={index}
                className={`achievement-card ${hasImage ? 'has-flip' : ''} ${
                  isFlipped ? 'is-flipped' : ''
                }`}
                onClick={() => hasImage && toggleFlip(index)}
              >
                <div className="achievement-card-inner">
                  <div className="achievement-card-front">
                    <div className="achievement-icon">🏆</div>
                    <div className="achievement-content">
                      <h3 className="achievement-title">{achievement.title}</h3>
                      <p className="achievement-org text-gold">{achievement.org}</p>
                      <p className="achievement-desc">{achievement.desc}</p>
                    </div>
                  </div>
                  {hasImage && (
                    <div className="achievement-card-back">
                      <img src={achievement.image} alt={achievement.title} />
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Achievements;
