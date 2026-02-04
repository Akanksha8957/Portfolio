'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, Twitter, Instagram } from 'lucide-react';

const SocialIcons = () => {
  const socials = [
    { name: 'GitHub', icon: <Github size={20} />, url: 'https://github.com/Akanksha8957' },
    { name: 'LinkedIn', icon: <Linkedin size={20} />, url: 'https://linkedin.com/in/akanksha-prajapati-759749222' },
    { name: 'Email', icon: <Mail size={20} />, url: 'mailto:akankshaprajapatibhu@gmail.com' },
  ];

  return (
    <>
      <div className="social-side pc-only">
        <ul className="social-list">
          {socials.map((social, i) => (
            <motion.li
              key={social.name}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1 + i * 0.1 }}
            >
              <a href={social.url} target="_blank" rel="noreferrer" aria-label={social.name}>
                {social.icon}
              </a>
            </motion.li>
          ))}
          <li className="line"></li>
        </ul>
      </div>

      <div className="email-side pc-only">
        <div className="email-container">
          <a href="mailto:akankshaprajapatibhu@gmail.com">akankshaprajapatibhu@gmail.com</a>
          <div className="line"></div>
        </div>
      </div>

      <style jsx>{`
        .social-side {
          display: flex;
          flex-direction: column;
          align-items: center;
          position: fixed;
          bottom: 0;
          left: 40px;
          z-index: 10;
        }
        .email-side {
          display: flex;
          flex-direction: column;
          align-items: center;
          position: fixed;
          bottom: 0;
          right: 40px;
          z-index: 10;
        }
        .social-list {
          display: flex;
          flex-direction: column;
          align-items: center;
          margin: 0;
          padding: 0;
          list-style: none;
        }
        .social-list li {
          margin-bottom: 25px;
          transition: var(--transition);
        }
        .social-list li:hover {
          transform: translateY(-3px);
        }
        .social-list a {
          color: var(--text-secondary);
        }
        .social-list a:hover {
          color: var(--accent);
        }
        .email-container {
          display: flex;
          flex-direction: column;
          align-items: center;
          position: relative;
        }
        .email-container a {
          writing-mode: vertical-rl;
          -webkit-writing-mode: vertical-rl;
          font-family: var(--font-mono);
          font-size: 13px;
          letter-spacing: 0.1em;
          color: var(--text-secondary);
          transition: var(--transition);
          padding: 10px;
          margin: 20px auto;
          text-decoration: none;
        }
        .email-container a:hover {
          color: var(--accent);
          transform: translateY(-3px);
        }
        .line {
          width: 1px;
          height: 90px;
          background-color: var(--text-secondary);
        }
        @media (max-width: 1080px) {
          .social-side {
            left: 20px;
          }
          .email-side {
            right: 20px;
          }
        }
        @media (max-width: 768px) {
          .pc-only {
            display: none;
          }
        }
      `}</style>
    </>
  );
};

export default SocialIcons;
