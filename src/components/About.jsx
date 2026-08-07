import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { resumeData } from '../data/resume';
import './About.css';

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate section header
      gsap.fromTo(
        '.about-header',
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
          },
        }
      );

      // Animate content blocks
      gsap.fromTo(
        '.about-block',
        { opacity: 0, y: 60 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.2,
          scrollTrigger: {
            trigger: '.about-content',
            start: 'top 70%',
          },
        }
      );

      // Animate education items
      gsap.fromTo(
        '.edu-item',
        { opacity: 0, x: -30 },
        {
          opacity: 1,
          x: 0,
          duration: 0.6,
          stagger: 0.15,
          scrollTrigger: {
            trigger: '.edu-list',
            start: 'top 75%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="about" ref={sectionRef} id="about">
      <div className="container">
        <div className="about-header section-header">
          <span className="section-label">01 / About</span>
          <h2 className="section-title">The Architect Behind the Code</h2>
        </div>

        <div className="about-content">
          <div className="about-block about-intro">
            <div className="about-image-column">
              <div className="about-image-wrapper">
                <img src="/me.png" alt="Shashank M S" className="about-profile-img" />
                <div className="about-image-glow"></div>
              </div>
            </div>

            <p className="body-lg">
              Hi, I'm Shashank. I enjoy building cloud-native solutions, automation tools, and full-stack applications that solve real-world problems.<br />
              I'm always curious about learning new technologies and sharpening my skills, whether it's cloud computing, Infrastructure as Code (IaC), or modern web development. I love turning ideas into simple, reliable, and user-friendly software.
            </p>
            <p className="body-lg text-muted">
              When I'm not coding, you'll probably find me watching movies, binge-watching web series, trying out new tech, or spending time exploring new ideas. I'm always excited to learn, build, and take on new challenges.
            </p>

          </div>

          <div className="about-block about-education">
            <h3 className="label text-gold">Education</h3>
            <ul className="edu-list">
              {resumeData.education.map((edu, index) => (
                <li key={index} className="edu-item">
                  <div className="edu-degree">{edu.degree}</div>
                  <div className="edu-details">
                    <span className="edu-institute">{edu.institute}</span>
                    <span className="edu-meta">
                      {edu.score} · {edu.year}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
