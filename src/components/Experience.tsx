import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { getResume } from '../api/resume';

interface ExpData {
  role: string;
  company: string;
  period: string;
  description: string;
}

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, x: -40 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.5, ease: "easeOut" as const },
  },
};

const Experience: React.FC = () => {
  const [experiences, setExperiences] = useState<ExpData[]>([]);

  useEffect(() => {
    getResume()
      .then((sections) => {
        const exp = sections.filter((s: any) => s.category === 'Experience');
        if (exp.length > 0) {
          setExperiences(
            exp.map((s: any) => ({
              role: s.title,
              company: s.organization,
              period: s.date_range,
              description: s.content,
            }))
          );
        } else {
          throw new Error('No exp found');
        }
      })
      .catch(() => {
        setExperiences([
          {
            role: 'Senior Full Stack Developer',
            company: 'Tech Mahindra',
            period: '2023 - Present',
            description:
              'Leading the development of scalable enterprise applications using React and Python.',
          },
          {
            role: 'Software Engineer',
            company: 'Wipro',
            period: '2021 - 2023',
            description:
              'Developed and maintained various client-facing web platforms with a focus on performance.',
          },
        ]);
      });
  }, []);

  return (
    <section className="section experience-section" id="experience">
      <div className="container">
        <div className="experience-header">
          <div className="experience-accent-line" />
          <h2 className="section-title">Work Experience</h2>
        </div>

        <motion.div
          className="experience-timeline"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <div className="timeline-line" />

          {experiences.map((exp: ExpData, index: number) => (
            <motion.div
              className="timeline-entry"
              key={index}
              variants={cardVariants}
            >
              <div className="timeline-dot" />
              <div className="experience-card glass">
                <div className="experience-card-top">
                  <h3 className="experience-role">{exp.role}</h3>
                  <span className="experience-period">{exp.period}</span>
                </div>
                <h4 className="experience-company">{exp.company}</h4>
                <p className="experience-description">{exp.description}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      <style>{`
        .experience-section {
          background: var(--bg-secondary);
        }

        .experience-header {
          display: flex;
          flex-direction: column;
          align-items: center;
          margin-bottom: 3rem;
        }

        .experience-accent-line {
          width: 60px;
          height: 3px;
          background: linear-gradient(135deg, #f97316, #f59e0b, #ef4444);
          border-radius: 2px;
          margin-bottom: 1rem;
        }

        .experience-timeline {
          position: relative;
          max-width: 800px;
          margin: 0 auto;
          padding-left: 20px;
        }

        .timeline-line {
          position: absolute;
          left: 5px;
          top: 0;
          bottom: 0;
          width: 2px;
          background: linear-gradient(to bottom, var(--accent-1), var(--accent-2));
          opacity: 0.4;
        }

        .timeline-entry {
          position: relative;
          margin-bottom: 2rem;
        }

        .timeline-entry:last-child {
          margin-bottom: 0;
        }

        .timeline-dot {
          position: absolute;
          left: -20px;
          top: 1.75rem;
          width: 12px;
          height: 12px;
          border-radius: 50%;
          background: linear-gradient(135deg, #f97316, #f59e0b, #ef4444);
          transform: translateX(-50%);
          z-index: 1;
        }

        .experience-card {
          margin-left: 30px;
          padding: 1.5rem 2rem;
          border-left: 4px solid var(--accent-1);
          border-radius: 8px;
        }

        .experience-card-top {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 1rem;
          margin-bottom: 0.5rem;
        }

        .experience-role {
          font-size: 1.25rem;
          font-weight: 700;
          color: var(--text-primary);
          margin: 0;
        }

        .experience-period {
          flex-shrink: 0;
          font-size: 0.8rem;
          font-weight: 500;
          padding: 0.25rem 0.75rem;
          background: rgba(249, 115, 22, 0.1);
          color: var(--accent-1);
          border: 1px solid rgba(249, 115, 22, 0.2);
          border-radius: 20px;
          white-space: nowrap;
        }

        .experience-company {
          color: var(--accent-2);
          font-weight: 500;
          font-size: 1rem;
          margin: 0 0 0.75rem 0;
        }

        .experience-description {
          color: var(--text-secondary);
          font-size: 0.95rem;
          line-height: 1.6;
          margin: 0;
        }

        @media (max-width: 768px) {
          .experience-timeline {
            padding-left: 0;
          }

          .timeline-line {
            display: none;
          }

          .timeline-dot {
            display: none;
          }

          .experience-card {
            margin-left: 0;
          }

          .experience-card-top {
            flex-direction: column;
            gap: 0.5rem;
          }
        }
      `}</style>
    </section>
  );
};

export default Experience;
