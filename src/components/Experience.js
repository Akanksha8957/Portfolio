'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';

const Experience = () => {
  const [activeTab, setActiveTab] = useState(0);

  const jobs = [
    {
      company: 'Oodles Technologies',
      title: 'Associate Consultant – AI & Full-Stack Development',
      range: 'Feb 2025 – Present',
      duties: [
        'Developed full-stack applications using Python (Django, FastAPI) and React.js, integrating REST APIs with responsive and secure interfaces.',
        'Built automation workflows using n8n, streamlining repetitive tasks and improving operational efficiency.',
        'Built RAG-based AI chatbots using Lang Chain and OpenAI, enabling context-aware query responses from internal documents.',
        'Applied prompt engineering and OpenAI operator prompting to enhance LLM output accuracy and reliability.',
        'Delivered AI-powered features with optimized frontend-backend integration and seamless user experience.'
      ]
    },
    {
      company: 'Coterie',
      title: 'Full-Stack Developer (Python Django & React)',
      range: 'Sept 2023 – March 2024',
      duties: [
        'Built full-stack web applications using Django and React.js, integrating responsive UI with robust backend functionality.',
        'Developed and integrated RESTful APIs for seamless communication between frontend and backend systems.',
        'Designed clean, user-friendly interfaces with HTML, CSS, JavaScript, and React component libraries.',
        'Optimized SQL databases for performance, ensuring efficient data handling and integrity.'
      ]
    }
  ];

  return (
    <section id="experience" className="experience section-padding container">
      <h2 className="numbered-heading">Where I’ve Worked</h2>

      <div className="inner">
        <div className="tab-list">
          {jobs.map((job, i) => (
            <button
              key={job.company}
              className={`tab-btn ${activeTab === i ? 'active' : ''}`}
              onClick={() => setActiveTab(i)}
            >
              {job.company}
            </button>
          ))}
          <div className="active-highlight"></div>
        </div>

        <div className="tab-panels">
          {jobs.map((job, i) => (
            <div key={job.company} className="tab-panel" hidden={activeTab !== i}>
              <h3>
                <span>{job.title}</span>
                <span className="company"> @ {job.company}</span>
              </h3>
              <p className="range">{job.range}</p>
              <ul className="list-marker">
                {job.duties.map((duty, j) => (
                  <li key={j}>{duty}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        .experience {
          max-width: 700px;
          margin-top: 100px;
        }
        .inner {
          display: flex;
          gap: 20px;
          margin-top: 10px;
        }
        @media (max-width: 600px) {
          .inner {
            display: block;
          }
        }
        .tab-list {
          position: relative;
          display: flex;
          flex-direction: column;
          width: max-content;
          z-index: 3;
        }
        @media (max-width: 600px) {
          .tab-list {
            flex-direction: row;
            width: 100%;
            overflow-x: auto;
            margin-bottom: 30px;
          }
        }
        .tab-btn {
          height: 42px;
          padding: 0 20px 2px;
          border-left: 2px solid var(--bg-tertiary);
          background: transparent;
          color: var(--text-secondary);
          font-family: var(--font-mono);
          font-size: 13px;
          text-align: left;
          cursor: pointer;
          transition: var(--transition);
          border-top: 0; border-right: 0; border-bottom: 0;
          white-space: nowrap;
        }
        @media (max-width: 600px) {
          .tab-btn {
            border-left: 0;
            border-bottom: 2px solid var(--bg-tertiary);
            text-align: center;
            min-width: 120px;
          }
        }
        .tab-btn:hover, .tab-btn.active {
          color: var(--accent);
          background: var(--bg-secondary);
        }
        .tab-btn.active {
          border-left-color: var(--accent);
        }
        @media (max-width: 600px) {
          .tab-btn.active {
            border-left-color: transparent;
            border-bottom-color: var(--accent);
          }
        }
        .active-highlight {
          position: absolute;
          top: 0;
          left: 0;
          width: 2px;
          height: 42px;
          background: var(--accent);
          transform: translateY(calc(${activeTab} * 42px));
          transition: transform 0.25s cubic-bezier(0.645, 0.045, 0.355, 1);
        }
        @media (max-width: 600px) {
          .active-highlight {
            top: auto;
            bottom: 0;
            width: 120px;
            height: 2px;
            transform: translateX(calc(${activeTab} * 120px));
          }
        }
        .tab-panel {
          padding-left: 10px;
        }
        .tab-panel h3 {
          font-size: 22px;
          font-weight: 500;
          margin-bottom: 5px;
        }
        .tab-panel .company {
          color: var(--accent);
        }
        .tab-panel .range {
          font-family: var(--font-mono);
          font-size: 13px;
          color: var(--text-secondary);
          margin-bottom: 25px;
        }
        .tab-panel li {
          font-size: 15px;
          line-height: 1.5;
        }
      `}</style>
    </section>
  );
};

export default Experience;
