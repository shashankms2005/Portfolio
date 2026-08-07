import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FaGithub, FaLinkedin, FaEnvelope, FaPhone } from 'react-icons/fa';
import { resumeData } from '../data/resume';
import './Contact.css';

gsap.registerPlugin(ScrollTrigger);

const Contact = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.contact-content',
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 90%',
          },
        }
      );

      gsap.fromTo(
        '.contact-link',
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.1,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 85%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const { header } = resumeData;

  return (
    <section className="contact" ref={sectionRef} id="contact">
      <div className="container">
        <div className="contact-content">
          <span className="section-label">06 / Contact</span>
          <h2 className="contact-title heading-display heading-xl">
            Let's Build<br />
            <span className="text-gold">Something Great</span>
          </h2>
          <p className="contact-subtitle body-lg text-muted">
            Have a project in mind or just want to connect? I'd love to hear from you.
          </p>

          <div className="contact-links">
            <a
              href={`mailto:${header.email}`}
              className="contact-link magnetic"
            >
              <FaEnvelope />
              <span>Email Me</span>
            </a>
            <a
              href={`tel:${header.phone}`}
              className="contact-link magnetic"
            >
              <FaPhone />
              <span>{header.phone}</span>
            </a>
            <a
              href={header.links.linkedin}
              className="contact-link magnetic"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaLinkedin />
              <span>LinkedIn</span>
            </a>
            <a
              href={header.links.github}
              className="contact-link magnetic"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaGithub />
              <span>GitHub</span>
            </a>
          </div>
        </div>

        <footer className="footer">
          <p className="footer-text">
            © {new Date().getFullYear()} {header.name}. All rights reserved.
          </p>
          <p className="footer-credit label">
            Designed & Built with ❤️
          </p>
        </footer>
      </div>
    </section>
  );
};

export default Contact;
