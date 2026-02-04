'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, Menu, X } from 'lucide-react';

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Experience', href: '#experience' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header className={`header ${scrolled ? 'scrolled' : ''}`}>
      <nav className="nav container">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="logo"
        >
          <Link href="/" aria-label="home">
            <svg id="logo" xmlns="http://www.w3.org/2000/svg" role="img" viewBox="0 0 84 96" width="42" height="42">
              <title>Logo</title>
              <g transform="translate(-8.000000, -2.000000)">
                <g transform="translate(11.000000, 5.000000)">
                  <path
                    stroke="#64ffda"
                    strokeWidth="5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    fill="none"
                    d="M 40, 5 L 75, 25 L 75, 65 L 40, 85 L 5, 65 L 5, 25 Z"
                  />
                  <text x="40" y="58" textAnchor="middle" fontSize="35" fill="#64ffda" fontFamily="system-ui" fontWeight="bold">A</text>
                </g>
              </g>
            </svg>
          </Link>
        </motion.div>

        <div className="nav-links pc-only">
          <ol>
            {navLinks.map((link, i) => (
              <motion.li
                key={link.name}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                <Link href={link.href}>
                  <span className="nav-num">0{i + 1}.</span> {link.name}
                </Link>
              </motion.li>
            ))}
          </ol>
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5 }}
          >
            <a href="/Akanksha_cv.pdf" target="_blank" className="resume-btn">
              Resume
            </a>
          </motion.div>
        </div>

        <div className="mobile-menu-btn" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X color="#64ffda" /> : <Menu color="#64ffda" />}
        </div>
      </nav>

      {/* Mobile Sidebar */}
      <div className={`mobile-sidebar ${menuOpen ? 'open' : ''}`}>
        <nav>
          <ol>
            {navLinks.map((link, i) => (
              <li key={link.name}>
                <Link href={link.href} onClick={() => setMenuOpen(false)}>
                  <span className="nav-num">0{i + 1}.</span> {link.name}
                </Link>
              </li>
            ))}
          </ol>
          <a href="/Akanksha_cv.pdf" target="_blank" className="resume-btn">
            Resume
          </a>
        </nav>
      </div>

      <style jsx>{`
        .header {
          position: fixed;
          top: 0;
          width: 100%;
          height: var(--nav-height);
          background: transparent;
          transition: var(--transition);
          z-index: 11;
          display: flex;
          align-items: center;
        }
        .header.scrolled {
          height: 70px;
          background: rgba(10, 25, 47, 0.7);
          backdrop-filter: blur(10px);
          border-bottom: 1px solid rgba(100, 255, 218, 0.1);
          box-shadow: 0 10px 30px -10px rgba(2, 12, 27, 0.7);
        }
        .nav {
          display: flex;
          justify-content: space-between;
          align-items: center;
          width: 100%;
        }
        .nav-links {
          display: flex;
          align-items: center;
        }
        .pc-only {
          display: none;
        }
        @media (min-width: 768px) {
          .pc-only {
            display: flex;
          }
          .mobile-menu-btn {
            display: none;
          }
        }
        ol {
          display: flex;
          padding: 0;
          margin: 0;
          list-style: none;
          gap: 20px;
        }
        li {
          padding: 10px;
          font-family: var(--font-mono);
          font-size: 13px;
        }
        .nav-num {
          color: var(--accent);
          margin-right: 5px;
        }
        .resume-btn {
          margin-left: 15px;
          padding: 0.6rem 1rem;
          border: 1px solid var(--accent);
          border-radius: 4px;
          color: var(--accent);
          font-family: var(--font-mono);
          font-size: 13px;
          transition: var(--transition);
        }
        .resume-btn:hover {
          background: var(--accent-tint);
        }
        .mobile-menu-btn {
          cursor: pointer;
          z-index: 12;
        }
        .mobile-sidebar {
          position: fixed;
          top: 0;
          bottom: 0;
          right: 0;
          width: min(75vw, 400px);
          height: 100vh;
          background: var(--bg-secondary);
          z-index: 11;
          display: flex;
          justify-content: center;
          align-items: center;
          transform: translateX(100%);
          transition: var(--transition);
        }
        .mobile-sidebar.open {
          transform: translateX(0);
        }
        .mobile-sidebar nav {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 2rem;
        }
        .mobile-sidebar ol {
          flex-direction: column;
          align-items: center;
          gap: 1.5rem;
        }
      `}</style>
    </header>
  );
};

export default Header;
