'use client';

import React from 'react';
import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <section className="hero container">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1 }}
      >
        <h1 className="mono-h1">Hi, my name is</h1>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.1 }}
      >
        <h2 className="big-heading">Akanksha Prajapati.</h2>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2 }}
      >
        <h3 className="big-heading secondary">I build AI-powered solutions.</h3>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.3 }}
      >
        <p className="hero-description">
          I'm an Associate Developer specializing in Python (Django, FastAPI), React, and databases.
          My passion lies in crafting intelligent applications using LangChain, RAG architecture, and OpenAI APIs.
          Currently, I'm focused on building seamless AI integrations at <a href="https://www.oodlestechnologies.com/" target="_blank">Oodles Technologies</a>.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.4 }}
        className="hero-cta"
      >
        <a href="#projects" className="cta-btn">Check out my work!</a>
      </motion.div>

      <style jsx>{`
        .hero {
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: flex-start;
          min-height: 100vh;
        }
        .mono-h1 {
          font-family: var(--font-mono);
          color: var(--accent);
          font-size: clamp(14px, 5vw, 16px);
          font-weight: 400;
          margin-bottom: 20px;
        }
        .big-heading {
          font-size: clamp(40px, 8vw, 72px);
          font-weight: 600;
          line-height: 1.1;
          color: var(--text-primary);
        }
        .big-heading.secondary {
          color: var(--text-secondary);
          margin-top: 10px;
          font-size: clamp(32px, 7vw, 64px);
        }
        .hero-description {
          margin: 30px 0 50px;
          max-width: 550px;
          font-size: clamp(16px, 3vw, 18px);
          line-height: 1.7;
        }
        .hero-description a {
          color: var(--accent);
        }
        .hero-cta {
          margin-top: 50px;
        }
        .cta-btn {
          color: var(--accent);
          background-color: transparent;
          border: 1px solid var(--accent);
          border-radius: 4px;
          padding: 1.25rem 2rem;
          font-size: 14px;
          font-family: var(--font-mono);
          line-height: 1;
          letter-spacing: 0.1em;
          transition: var(--transition);
        }
        .cta-btn:hover {
          background-color: var(--accent-tint);
          transform: translateY(-3px);
          box-shadow: 0 10px 30px -15px var(--accent-tint);
        }
      `}</style>
    </section>
  );
};

export default Hero;
