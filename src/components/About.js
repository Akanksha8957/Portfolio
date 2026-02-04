'use client';

import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  const skills = [
    'Python (Django, FastAPI)', 'React.js', 'LangChain',
    'OpenAI API', 'MySQL / PostgreSQL / MongoDB', 'n8n Automation'
  ];

  return (
    <section id="about" className="about section-padding container">
      <h2 className="numbered-heading">About Me</h2>

      <div className="inner">
        <div className="about-text">
          <div>
            <p>
              I am Akanksha Prajapati, an enthusiastic Associate Developer specializing in full-stack web development and AI-powered solutions. I have hands-on experience building scalable applications using Python (Django), React, and databases, and creating intelligent AI chatbots with LangChain, RAG architecture, and OpenAI APIs.            </p>

            <p>
              I focus on writing clean, efficient, and maintainable code, integrating REST APIs, JWT authentication, and vector search-based AI solutions to deliver seamless user experiences. I am passionate about solving complex problems, learning emerging technologies, and contributing to innovative projects that have tangible impact.            </p>

            {/* <p>
              Recently, I was recognized as a <b className="highlight">top performer</b> in Web Development by Internshala and have successfully implemented complex database optimizations.
            </p> */}

            <p>Here are a few technologies I’ve been working with recently:</p>
          </div>

          <ul className="skills-list list-marker">
            {skills.map(skill => <li key={skill}>{skill}</li>)}
          </ul>
        </div>

        <div className="about-pic">
          <div className="wrapper">
            <div className="overlay"></div>
            <div className="placeholder-img">
              <img src="/female_developer_avatar.png" alt="Akanksha Prajapati" style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '4px' }} />
            </div>
          </div>
        </div>
      </div>

      <div className="certs-section">
        <h3 className="sub-heading">Certifications & Milestones</h3>
        <div className="certs-grid">
          <div className="cert-card">
            <h4>Internshala</h4>
            <p>Web Development Certified (100% score)</p>
          </div>
          <div className="cert-card">
            <h4>Infosys</h4>
            <p>Introduction to Python – Springboard</p>
          </div>
          <div className="cert-card">
            <h4>Oasis Infobyte</h4>
            <p>Web Development Internship</p>
          </div>
        </div>
      </div>

      <style jsx>{`
        .inner {
          display: grid;
          grid-template-columns: 3fr 2fr;
          gap: 50px;
          margin-top: 10px;
        }
        @media (max-width: 768px) {
          .inner {
            display: block;
          }
        }
        .about-text p {
          margin-bottom: 15px;
        }
        .highlight {
            color: var(--accent);
        }
        .about-text a {
            color: var(--accent);
        }
        .skills-list {
          display: grid;
          grid-template-columns: repeat(2, minmax(140px, 200px));
          gap: 0 10px;
          padding: 0;
          margin: 20px 0 0 0;
        }
        .skills-list li {
          font-family: var(--font-mono);
          font-size: 13px;
        }
        .about-pic {
          position: relative;
          max-width: 280px;
        }
        @media (max-width: 768px) {
          .about-pic {
            margin: 50px auto 0;
          }
        }
        .wrapper {
          box-shadow: 0 10px 30px -15px rgba(2, 12, 27, 0.7);
          display: block;
          position: relative;
          width: 100%;
          border-radius: 4px;
          background-color: var(--accent);
          transition: var(--transition);
        }
        .wrapper:hover {
            transform: translate(-4px, -4px);
            box-shadow: 0 20px 30px -15px rgba(2, 12, 27, 0.7);
        }
        .wrapper::after {
            content: "";
            display: block;
            position: absolute;
            width: 100%;
            height: 100%;
            border-radius: 4px;
            border: 2px solid var(--accent);
            top: 15px;
            left: 15px;
            z-index: -1;
            transition: var(--transition);
        }
        .wrapper:hover::after {
            top: 10px;
            left: 10px;
        }
        .overlay {
          position: absolute;
          width: 100%;
          height: 100%;
          border-radius: 4px;
          background-color: var(--accent);
          opacity: 0.2;
          transition: var(--transition);
          z-index: 1;
        }
        .wrapper:hover .overlay {
            background: transparent;
        }
        .placeholder-img {
          position: relative;
          border-radius: 4px;
          transition: var(--transition);
          background: var(--bg-secondary);
          display: flex;
          justify-content: center;
          align-items: center;
          aspect-ratio: 1/1;
          overflow: hidden;
        }
        .wrapper:hover .placeholder-img {
            filter: none;
        }
        .certs-section {
          margin-top: 80px;
        }
        .sub-heading {
            font-size: 20px;
            margin-bottom: 25px;
            color: var(--text-primary);
        }
        .certs-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 20px;
        }
        .cert-card {
          background: var(--bg-secondary);
          padding: 25px;
          border-radius: 4px;
          border-top: 2px solid var(--accent);
          transition: var(--transition);
        }
        .cert-card:hover {
            transform: translateY(-5px);
            background: var(--bg-tertiary);
        }
        .cert-card h4 {
          color: var(--accent);
          font-family: var(--font-mono);
          font-size: 14px;
          margin-bottom: 8px;
        }
        .cert-card p {
          font-size: 14px;
          margin: 0;
          color: var(--text-secondary);
        }
      `}</style>
    </section>
  );
};

export default About;
