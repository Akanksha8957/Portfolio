'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Loader from '@/components/Loader';
import Header from '@/components/Header';
import SocialIcons from '@/components/SocialIcons';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Experience from '@/components/Experience';
import Projects from '@/components/Projects';
import Contact from '@/components/Contact';

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <div className="app-container">
      <AnimatePresence mode="wait">
        {isLoading ? (
          <Loader key="loader" finishLoading={() => setIsLoading(false)} />
        ) : (
          <motion.main
            key="main"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <Header />
            <SocialIcons />

            <div id="content">
              <Hero />
              <About />
              <Experience />
              <Projects />
              <Contact />

              <footer className="footer-simple container">
                <a href="https://github.com/Akanksha8957" target="_blank" rel="noreferrer">
                  Built by Akanksha Prajapati
                </a>
              </footer>
            </div>
          </motion.main>
        )}
      </AnimatePresence>

      <style jsx>{`
        .app-container {
          min-height: 100vh;
        }
        #content {
          counter-reset: section;
        }
        .footer-simple {
          padding: 20px 0;
          text-align: center;
          font-family: var(--font-mono);
          font-size: 12px;
          color: var(--text-secondary);
        }
        .footer-simple a:hover {
          color: var(--accent);
        }
      `}</style>
    </div>
  );
}
