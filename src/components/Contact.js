'use client';

import React from 'react';
import { motion } from 'framer-motion';

const Contact = () => {
  return (
    <section id="contact" className="contact section-padding container">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="contact-inner"
      >
        <h2 className="numbered-heading overline">What’s Next?</h2>
        <h2 className="title">Get In Touch</h2>
        <p className="description">
          I’m currently looking for new opportunities to contribute to innovative AI and full-stack projects.
          Whether you have a question or just want to say hi, I’ll try my best to get back to you!
        </p>
        <a className="email-link" href="mailto:akankshaprajapatibhu@gmail.com">
          Say Hello
        </a>
      </motion.div>

      <style jsx>{`
        .contact {
          text-align: center;
          max-width: 600px;
          margin: 0 auto;
        }
        .numbered-heading.overline {
          justify-content: center;
          color: var(--accent);
          font-family: var(--font-mono);
          font-size: 16px;
          font-weight: 400;
          margin-bottom: 20px;
          margin-top: 100px;
        }
        .numbered-heading.overline::after {
          display: none;
        }
        .title {
          font-size: clamp(40px, 5vw, 60px);
          margin-bottom: 15px;
          color: var(--text-primary);
        }
        .description {
          margin-bottom: 50px;
        }
        .email-link {
          color: var(--accent);
          background-color: transparent;
          border: 1px solid var(--accent);
          border-radius: 4px;
          padding: 1.25rem 1.75rem;
          font-size: 14px;
          font-family: var(--font-mono);
          line-height: 1;
          transition: var(--transition);
          display: inline-block;
        }
        .email-link:hover {
          background-color: var(--accent-tint);
          transform: translateY(-3px);
        }
      `}</style>
    </section>
  );
};

export default Contact;
