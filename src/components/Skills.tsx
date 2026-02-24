import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { getResume } from '../api/resume';

interface SkillCategory {
  title: string;
  skills: string[];
}

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut" as const,
    },
  },
};

const Skills: React.FC = () => {
  const [categories, setCategories] = useState<SkillCategory[]>([]);

  useEffect(() => {
    getResume()
      .then((sections) => {
        const skills = sections.filter((s: any) => s.category === 'Skills');
        if (skills.length > 0) {
          setCategories(
            skills.map((s: any) => ({
              title: s.title,
              skills: s.content.split(',').map((item: string) => item.trim()),
            }))
          );
        } else {
          throw new Error('No skills found');
        }
      })
      .catch(() => {
        setCategories([
          {
            title: 'Frontend',
            skills: ['React', 'TypeScript', 'Next.js', 'Tailwind CSS', 'HTML/CSS'],
          },
          {
            title: 'Backend',
            skills: ['Python', 'FastAPI', 'Node.js', 'Express', 'PostgreSQL'],
          },
          {
            title: 'Tools & Others',
            skills: ['Git', 'Docker', 'AWS', 'Figma', 'Agile'],
          },
        ]);
      });
  }, []);

  return (
    <section className="section" id="skills">
      <div className="container">
        <div className="skills-accent-line" />
        <h2 className="section-title">Technical Skills</h2>

        <motion.div
          className="grid grid-cols-3"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          {categories.map((category, index) => (
            <motion.div
              key={index}
              className="glass skill-card"
              variants={cardVariants}
            >
              <div className="skill-card-gradient-bar" />
              <div className="skill-card-content">
                <h3 className="skill-category-title text-gradient">
                  {category.title}
                </h3>
                <div className="skill-list">
                  {category.skills.map((skill: string, sIndex: number) => (
                    <div key={sIndex} className="skill-item">
                      <span className="skill-dot" />
                      <span className="skill-name">{skill}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      <style>{`
        .skills-accent-line {
          width: 60px;
          height: 3px;
          background: var(--gradient-fire);
          margin: 0 auto 1.5rem auto;
          border-radius: 2px;
        }

        .skill-card {
          position: relative;
          overflow: hidden;
          transition: transform var(--transition-fast), box-shadow var(--transition-fast);
          padding: 0;
        }

        .skill-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 8px 30px rgba(249, 115, 22, 0.15);
          border-color: rgba(249, 115, 22, 0.3);
        }

        .skill-card-gradient-bar {
          width: 100%;
          height: 4px;
          background: var(--gradient-fire);
          border-radius: inherit;
          border-bottom-left-radius: 0;
          border-bottom-right-radius: 0;
        }

        .skill-card-content {
          padding: 2rem;
        }

        .skill-category-title {
          font-size: 1.3rem;
          font-weight: 700;
          margin-bottom: 1.5rem;
        }

        .skill-list {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .skill-item {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .skill-dot {
          width: 8px;
          height: 8px;
          min-width: 8px;
          background: var(--accent-1);
          border-radius: 50%;
          box-shadow: 0 0 10px rgba(249, 115, 22, 0.5);
        }

        .skill-name {
          color: var(--text-secondary);
          font-size: 1rem;
          font-weight: 500;
        }
      `}</style>
    </section>
  );
};

export default Skills;
