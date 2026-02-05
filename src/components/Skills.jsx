import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { resumeData } from '../data/resume';
import './Skills.css';

gsap.registerPlugin(ScrollTrigger);

const Skills = () => {
  const sectionRef = useRef(null);
  const terminalRef = useRef(null);
  const [activeCategory, setActiveCategory] = useState('all');
  const [isTyping, setIsTyping] = useState(false);

  const categories = Object.keys(resumeData.skills);
  
  const getSkillsForCategory = (category) => {
    if (category === 'all') {
      return Object.entries(resumeData.skills).flatMap(([cat, skills]) =>
        skills.map(skill => ({ name: skill, category: cat }))
      );
    }
    return resumeData.skills[category]?.map(skill => ({ name: skill, category })) || [];
  };

  const categoryIcons = {
    languages: '💻',
    frontend: '🎨',
    backend: '⚙️',
    databases: '🗄️',
    tools: '🔧',
  };

  const categoryCommands = {
    all: 'ls -la ./skills/*',
    languages: 'cat ./skills/languages.json',
    frontend: 'cat ./skills/frontend.json',
    backend: 'cat ./skills/backend.json',
    databases: 'cat ./skills/databases.json',
    tools: 'cat ./skills/tools.json',
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.skills-header',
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
        '.terminal-container',
        { opacity: 0, y: 30, scale: 0.98 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.8,
          scrollTrigger: {
            trigger: '.terminal-container',
            start: 'top 85%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Animate skills on category change
  useEffect(() => {
    setIsTyping(true);
    const timeout = setTimeout(() => {
      setIsTyping(false);
      gsap.fromTo(
        '.skill-line',
        { opacity: 0, x: -20 },
        { opacity: 1, x: 0, duration: 0.3, stagger: 0.05 }
      );
    }, 800);
    return () => clearTimeout(timeout);
  }, [activeCategory]);

  const skills = getSkillsForCategory(activeCategory);

  return (
    <section className="skills" ref={sectionRef} id="skills">
      <div className="container">
        <div className="skills-header section-header">
          <span className="section-label">02 / Skills</span>
          <h2 className="section-title">Tech Arsenal</h2>
        </div>

        <div className="terminal-container" ref={terminalRef}>
          {/* Terminal Header */}
          <div className="terminal-header">
            <div className="terminal-buttons">
              <span className="terminal-btn close"></span>
              <span className="terminal-btn minimize"></span>
              <span className="terminal-btn maximize"></span>
            </div>
            <span className="terminal-title">shashank@portfolio:~/skills</span>
            <div className="terminal-tabs">
              {['all', ...categories].map((cat) => (
                <button
                  key={cat}
                  className={`terminal-tab ${activeCategory === cat ? 'active' : ''}`}
                  onClick={() => setActiveCategory(cat)}
                >
                  {cat === 'all' ? '📁 all' : `${categoryIcons[cat] || '📄'} ${cat}`}
                </button>
              ))}
            </div>
          </div>

          {/* Terminal Body */}
          <div className="terminal-body">
            {/* Command Line */}
            <div className="command-line">
              <span className="prompt">
                <span className="prompt-user">shashank</span>
                <span className="prompt-at">@</span>
                <span className="prompt-host">portfolio</span>
                <span className="prompt-colon">:</span>
                <span className="prompt-path">~/skills</span>
                <span className="prompt-symbol">$</span>
              </span>
              <span className="command-text">
                {categoryCommands[activeCategory]}
                <span className="cursor">▊</span>
              </span>
            </div>

            {/* Output */}
            <div className="terminal-output">
              {isTyping ? (
                <div className="loading-line">
                  <span className="loading-spinner">⣾</span> Loading skills...
                </div>
              ) : (
                <>
                  <div className="output-header">
                    // Found {skills.length} skills in {activeCategory === 'all' ? 'all categories' : activeCategory}
                  </div>
                  <div className="skills-output">
                    {skills.map((skill, index) => (
                      <div 
                        key={`${skill.name}-${index}`} 
                        className="skill-line"
                        data-category={skill.category}
                      >
                        <span className="skill-bullet">▸</span>
                        <span className="skill-name-terminal">{skill.name}</span>
                        {activeCategory === 'all' && (
                          <span className="skill-tag" data-category={skill.category}>
                            [{skill.category}]
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                  <div className="output-footer">
                    <span className="success-icon">✓</span> Process completed successfully
                  </div>
                </>
              )}
            </div>

            {/* Status Bar */}
            <div className="terminal-status">
              <span className="status-left">
                <span className="status-icon">⚡</span> 
                {skills.length} items
              </span>
              <span className="status-right">
                UTF-8 | JavaScript
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
