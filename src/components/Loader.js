'use strict';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Loader = ({ finishLoading }) => {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    const timeout = setTimeout(() => setIsMounted(true), 10);
    return () => clearTimeout(timeout);
  }, []);

  return (
    <AnimatePresence>
      <div className="loader-container">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 0.1 }}
          transition={{ duration: 0.5 }}
          onAnimationComplete={() => setTimeout(finishLoading, 200)}
          className="loader-logo"
        >
          <svg
            id="logo"
            xmlns="http://www.w3.org/2000/svg"
            role="img"
            viewBox="0 0 84 96"
            width="100"
            height="100"
          >
            <title>Logo</title>
            <g transform="translate(-8.000000, -2.000000)">
              <g transform="translate(11.000000, 5.000000)">
                <motion.path
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1.5, ease: "easeInOut" }}
                  stroke="#64ffda"
                  strokeWidth="5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill="none"
                  d="M 40, 5 L 75, 25 L 75, 65 L 40, 85 L 5, 65 L 5, 25 Z"
                />
                <motion.text
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1, duration: 0.5 }}
                  x="40"
                  y="58"
                  textAnchor="middle"
                  fontSize="40"
                  fill="#64ffda"
                  fontFamily="system-ui"
                  fontWeight="bold"
                >
                  A
                </motion.text>
              </g>
            </g>
          </svg>
        </motion.div>
        <style jsx>{`
          .loader-container {
            position: fixed;
            top: 0;
            bottom: 0;
            left: 0;
            right: 0;
            width: 100%;
            height: 100%;
            background-color: #0a192f;
            display: flex;
            justify-content: center;
            align-items: center;
            z-index: 99;
          }
        `}</style>
      </div>
    </AnimatePresence>
  );
};

export default Loader;
