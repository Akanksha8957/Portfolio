'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Github, ExternalLink, Folder } from 'lucide-react';

const Projects = () => {
  const featuredProject = {
    title: 'High-Performance RAG Assistant',
    description: 'A cutting-edge AI assistant built using Python, Django, and React. It leverages LangChain and OpenAI API with FAISS vector search to provide context-aware, document-based responses. The project features a robust RAG architecture and operator prompting for high-accuracy results, making it a powerful tool for enterprise-level document intelligence.',
    tech: ['Python', 'Django', 'React', 'LangChain', 'OpenAI', 'FAISS'],
    github: 'https://github.com/Akanksha8957/Rag-Bot-High-Performance-RAG-Assistant.git',
    external: '#'
  };

  const otherProjects = [
    {
      title: 'Face Mask Detection',
      description: 'A deep learning model using Python, Keras, and OpenCV to detect if a person is wearing a mask with 95% accuracy.',
      tech: ['Python', 'Keras', 'OpenCV', 'TensorFlow'],
      github: 'https://github.com/Akanksha8957/Fcae-Mask-Detection-using-python-OpenCV-and-TensorFlow.git',
      external: '#'
    },
    {
      title: 'Basic Banking System',
      description: 'Account management, transactions, and balance viewing application demonstrating proficiency in front-end development.',
      tech: ['HTML', 'CSS', 'JavaScript'],
      github: 'https://github.com/Akanksha8957/Banking-System.git',
      external: '#'
    },
    {
      title: 'Automation Workflows',
      description: 'Streamlining repetitive tasks and improving operational efficiency using n8n and Python integrations.',
      tech: ['n8n', 'Python', 'API Integration'],
      github: '#',
      external: '#'
    }
  ];

  return (
    <section id="projects" className="projects section-padding container">
      <h2 className="numbered-heading">Some Things I’ve Built</h2>

      <div className="featured-container">
        <motion.div
          className="featured-content"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <p className="featured-overline">Featured Project</p>
          <h3 className="featured-title">{featuredProject.title}</h3>
          <div className="featured-description">
            <p>{featuredProject.description}</p>
          </div>
          <ul className="featured-tech-list">
            {featuredProject.tech.map(t => <li key={t}>{t}</li>)}
          </ul>
          <div className="featured-links">
            <a href={featuredProject.github} target="_blank" rel="noreferrer"><Github size={20} /></a>
            <a href={featuredProject.external} target="_blank" rel="noreferrer"><ExternalLink size={20} /></a>
          </div>
        </motion.div>
      </div>

      <h3 className="noteworthy-title">Other Noteworthy Projects</h3>
      <div className="projects-grid">
        {otherProjects.map((project, i) => (
          <motion.div
            key={project.title}
            className="project-card"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
          >
            <div className="project-inner">
              <header>
                <div className="project-top">
                  <div className="folder"><Folder size={40} color="#64ffda" strokeWidth={1} /></div>
                  <div className="project-links">
                    <a href={project.github} target="_blank" rel="noreferrer"><Github size={20} /></a>
                    {project.external !== '#' && <a href={project.external} target="_blank" rel="noreferrer"><ExternalLink size={20} /></a>}
                  </div>
                </div>
                <h3 className="project-title">{project.title}</h3>
                <div className="project-description"><p>{project.description}</p></div>
              </header>
              <footer>
                <ul className="project-tech-list">
                  {project.tech.map(t => <li key={t}>{t}</li>)}
                </ul>
              </footer>
            </div>
          </motion.div>
        ))}
      </div>

      <style jsx>{`
        .numbered-heading {
          display: flex;
          align-items: center;
          position: relative;
          margin: 100px 0 40px;
          width: 100%;
          font-size: clamp(26px, 5vw, 32px);
          white-space: nowrap;
        }
        .numbered-heading::before {
          content: "03. ";
          margin-right: 10px;
          color: var(--accent);
          font-family: var(--font-mono);
          font-size: clamp(16px, 3vw, 20px);
          font-weight: 400;
        }
        .numbered-heading::after {
          content: "";
          display: block;
          position: relative;
          top: -5px;
          width: 300px;
          height: 1px;
          margin-left: 20px;
          background-color: var(--bg-tertiary);
        }
        .featured-container {
          margin-bottom: 100px;
          position: relative;
        }
        .featured-content {
          position: relative;
          z-index: 2;
          max-width: 700px;
        }
        .featured-overline {
          margin: 10px 0;
          color: var(--accent);
          font-family: var(--font-mono);
          font-size: 13px;
          font-weight: 400;
        }
        .featured-title {
          color: var(--text-primary);
          font-size: clamp(24px, 5vw, 28px);
          margin-bottom: 20px;
        }
        .featured-description {
          box-shadow: 0 10px 30px -15px rgba(2, 12, 27, 0.7);
          transition: var(--transition);
          position: relative;
          z-index: 2;
          padding: 25px;
          border-radius: 4px;
          background-color: var(--bg-secondary);
          color: var(--text-secondary);
          font-size: 18px;
        }
        .featured-tech-list {
          display: flex;
          flex-wrap: wrap;
          position: relative;
          z-index: 2;
          margin: 25px 0 10px;
          padding: 0;
          list-style: none;
        }
        .featured-tech-list li {
          margin: 0 20px 5px 0;
          color: var(--text-secondary);
          font-family: var(--font-mono);
          font-size: 13px;
          white-space: nowrap;
        }
        .featured-links {
          display: flex;
          align-items: center;
          position: relative;
          margin-top: 10px;
          margin-left: -10px;
          color: var(--text-primary);
        }
        .featured-links a {
          padding: 10px;
        }
        .featured-links a:hover {
          color: var(--accent);
        }
        .noteworthy-title {
          text-align: center;
          margin-bottom: 50px;
          font-size: 24px;
        }
        .projects-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
          gap: 15px;
        }
        .project-inner {
          box-shadow: 0 10px 30px -15px rgba(2, 12, 27, 0.7);
          display: flex;
          justify-content: space-between;
          flex-direction: column;
          height: 100%;
          padding: 2rem 1.75rem;
          border-radius: 4px;
          background-color: var(--bg-secondary);
          transition: var(--transition);
        }
        .project-card:hover .project-inner {
          transform: translateY(-7px);
        }
        .project-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 35px;
        }
        .project-links a {
          padding: 5px 10px;
        }
        .project-links a:hover {
          color: var(--accent);
        }
        .project-title {
          margin: 0 0 10px;
          color: var(--text-primary);
          font-size: 22px;
        }
        .project-card:hover .project-title {
          color: var(--accent);
        }
        .project-description {
          color: var(--text-secondary);
          font-size: 17px;
        }
        .project-tech-list {
          display: flex;
          flex-wrap: wrap;
          margin-top: 20px;
          list-style: none;
          padding: 0;
        }
        .project-tech-list li {
          font-family: var(--font-mono);
          font-size: 12px;
          margin-right: 15px;
          color: var(--text-secondary);
        }
      `}</style>
    </section>
  );
};

export default Projects;
