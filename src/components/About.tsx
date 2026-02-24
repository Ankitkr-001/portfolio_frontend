import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { getResume } from '../api/resume';

interface AboutData {
  content: string;
}

const containerVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" as const },
  },
};

const statsContainerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1 },
  },
};

const statCardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: "easeOut" as const },
  },
};

const stats = [
  { label: 'Location', value: 'India' },
  { label: 'Availability', value: 'Remote Ready' },
  { label: 'Languages', value: 'English, Hindi' },
];

const About: React.FC = () => {
  const [data, setData] = useState<AboutData | null>(null);

  useEffect(() => {
    getResume()
      .then(sections => {
        const about = sections.find((s: any) => s.category === 'About');
        if (about) setData(about);
      })
      .catch(() => {
        setData({
          content:
            'I specialize in creating high-performance, accessible, and beautiful web applications. My journey in software development began with a curiosity for how things work, which has evolved into a professional pursuit of technical excellence.',
        });
      });
  }, []);

  return (
    <section className="section about-section" id="about">
      <div className="container">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={containerVariants}
        >
          {/* Accent line */}
          <div className="about-accent-line" />

          {/* Title */}
          <h2 className="section-title">About Me</h2>

          {/* Subtitle */}
          <p className="about-subtitle">Get to know me a little better</p>

          {/* Two-column layout */}
          <div className="grid grid-cols-2 about-grid">
            {/* LEFT: Text content */}
            <div className="glass about-text-card">
              <h3 className="about-heading">Passionate Developer</h3>
              <p className="about-paragraph">{data?.content}</p>
              <p className="about-paragraph">
                When I'm not coding, you'll find me exploring the latest AI
                advancements or contributing to open-source projects. I believe
                in continuous learning and the power of community.
              </p>
            </div>

            {/* RIGHT: Stat cards stacked vertically */}
            <motion.div
              className="about-stats-column"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={statsContainerVariants}
            >
              {stats.map((stat) => (
                <motion.div
                  key={stat.label}
                  className="glass about-stat-card"
                  variants={statCardVariants}
                >
                  <span className="about-stat-label">{stat.label}</span>
                  <span className="about-stat-value">{stat.value}</span>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </div>

      <style>{`
        .about-section {
          background: var(--bg-secondary);
        }

        .about-accent-line {
          width: 60px;
          height: 3px;
          background: var(--gradient-fire);
          margin: 0 auto 1rem auto;
          border-radius: 2px;
        }

        .about-subtitle {
          text-align: center;
          color: var(--text-secondary);
          font-size: 1.05rem;
          margin-bottom: 3rem;
        }

        .about-grid {
          align-items: start;
          gap: 2rem;
        }

        /* Left: text card */
        .about-text-card {
          padding: 2rem;
        }

        .about-heading {
          color: var(--accent-1);
          font-size: 1.4rem;
          font-weight: 700;
          margin-bottom: 1.25rem;
        }

        .about-paragraph {
          color: var(--text-secondary);
          line-height: 1.75;
          margin-bottom: 1.25rem;
        }

        .about-paragraph:last-child {
          margin-bottom: 0;
        }

        /* Right: stats column */
        .about-stats-column {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .about-stat-card {
          padding: 1.5rem;
          border-left: 4px solid var(--accent-1);
          display: flex;
          flex-direction: column;
          gap: 0.35rem;
        }

        .about-stat-label {
          color: var(--text-dim);
          font-size: 0.85rem;
          font-weight: 500;
          text-transform: uppercase;
          letter-spacing: 0.04em;
        }

        .about-stat-value {
          color: var(--text-primary);
          font-size: 1.1rem;
          font-weight: 700;
        }

        @media (max-width: 768px) {
          .about-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
};

export default About;
