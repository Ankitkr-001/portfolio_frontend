import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const subtitles = [
  'Full Stack Developer',
  'React Specialist',
  'UI/UX Enthusiast',
  'Problem Solver',
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const childVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut" as const,
    },
  },
};

const Hero: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [fade, setFade] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setFade(false);
      setTimeout(() => {
        setCurrentIndex((prev) => (prev + 1) % subtitles.length);
        setFade(true);
      }, 300);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <style>{`
        .hero-rotating-subtitle {
          display: inline-block;
          min-height: 1.5em;
          transition: opacity 0.3s ease, transform 0.3s ease;
        }

        .hero-rotating-subtitle.fade-in {
          opacity: 1;
          transform: translateY(0);
        }

        .hero-rotating-subtitle.fade-out {
          opacity: 0;
          transform: translateY(8px);
        }

        .hero-description {
          font-size: 1.125rem;
          line-height: 1.75;
          color: var(--text-secondary);
          max-width: 540px;
          margin: 0 auto 2.5rem;
        }

        .sphere-3 {
          position: absolute;
          border-radius: 50%;
          filter: blur(80px);
          opacity: 0.15;
          width: 400px;
          height: 400px;
          background: var(--gradient-fire);
          bottom: -10%;
          left: 50%;
          transform: translateX(-50%);
          animation: float-sphere-3 10s ease-in-out infinite;
        }

        @keyframes float-sphere-3 {
          0%, 100% {
            transform: translateX(-50%) translateY(0);
          }
          50% {
            transform: translateX(-50%) translateY(-40px);
          }
        }

        .hero-scroll-indicator {
          position: absolute;
          bottom: 2rem;
          left: 50%;
          transform: translateX(-50%);
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.5rem;
          cursor: pointer;
          color: var(--text-dim);
          transition: color var(--transition-fast);
        }

        .hero-scroll-indicator:hover {
          color: var(--accent-1);
        }

        .hero-scroll-indicator span {
          font-size: 0.75rem;
          letter-spacing: 0.15em;
          text-transform: uppercase;
        }

        .hero-scroll-indicator svg {
          animation: bounce-arrow 2s ease-in-out infinite;
        }

        @keyframes bounce-arrow {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(8px);
          }
        }

        .hero-subtitle-wrapper {
          min-height: 2.5rem;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 1.5rem;
        }

        .hero-subtitle-text {
          font-size: 1.25rem;
          font-weight: 500;
          color: var(--accent-2);
          letter-spacing: 0.02em;
        }

        .hero-badge-fire {
          border: 1px solid rgba(249, 115, 22, 0.3);
          box-shadow: 0 0 12px rgba(249, 115, 22, 0.15), inset 0 0 12px rgba(249, 115, 22, 0.05);
        }
      `}</style>

      <section className="hero-section" id="home">
        <div className="hero-background">
          <div className="gradient-sphere sphere-1"></div>
          <div className="gradient-sphere sphere-2"></div>
          <div className="sphere-3"></div>
        </div>

        <div className="container">
          <motion.div
            className="hero-content"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.div variants={childVariants}>
              <div className="badge glass hero-badge-fire">Full Stack Developer</div>
            </motion.div>

            <motion.h1 className="hero-title" variants={childVariants}>
              Hi, I'm <span className="text-gradient">Ankit Kumar</span>
            </motion.h1>

            <motion.div className="hero-subtitle-wrapper" variants={childVariants}>
              <span
                className={`hero-rotating-subtitle hero-subtitle-text ${
                  fade ? 'fade-in' : 'fade-out'
                }`}
              >
                {subtitles[currentIndex]}
              </span>
            </motion.div>

            <motion.p className="hero-description" variants={childVariants}>
              I build scalable web applications with a focus on high performance
              and amazing user experiences. Specialty in React, Node.js, and
              Modern Databases.
            </motion.p>

            <motion.div className="hero-ctas" variants={childVariants}>
              <a href="#projects" className="btn btn-primary">
                View Projects
              </a>
              <a href="#contact" className="btn btn-outline">
                Get in Touch
              </a>
            </motion.div>

            <motion.a
              href="#about"
              className="hero-scroll-indicator"
              variants={childVariants}
              aria-label="Scroll down"
            >
              <span>Scroll</span>
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </motion.a>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default Hero;
