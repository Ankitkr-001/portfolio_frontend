import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { getResume } from '../api/resume';

interface Project {
  title: string;
  description: string;
  tech: string[];
  link: string;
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
  hidden: { opacity: 0, scale: 0.9 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5, ease: "easeOut" as const },
  },
};

const Projects: React.FC = () => {
  const [projects, setProjects] = useState<Project[]>([]);

  useEffect(() => {
    getResume()
      .then((sections) => {
        const proj = sections.filter((s: any) => s.category === 'Projects');
        if (proj.length > 0) {
          setProjects(
            proj.map((s: any) => ({
              title: s.title,
              description: s.content,
              tech: ['React', 'Python', 'FastAPI'],
              link: '#',
            }))
          );
        } else {
          throw new Error('No projects found');
        }
      })
      .catch(() => {
        setProjects([
          {
            title: 'AI Portfolio Chat',
            description:
              'A full-stack portfolio with an integrated AI assistant that answers questions based on personal resume data.',
            tech: ['React', 'Python', 'FastAPI', 'OpenRouter'],
            link: '#',
          },
          {
            title: 'E-Commerce Dashboard',
            description:
              'Real-time analytics dashboard for an e-commerce platform with complex data visualizations.',
            tech: ['Next.js', 'TypeScript', 'D3.js', 'Firebase'],
            link: '#',
          },
          {
            title: 'Creative Agency Site',
            description:
              'A visually stunning website for a creative agency with heavy focus on animations and glassmorphism.',
            tech: ['React', 'Framer Motion', 'CSS3'],
            link: '#',
          },
        ]);
      });
  }, []);

  return (
    <section
      id="projects"
      className="section"
      style={{ background: 'var(--bg-secondary)' }}
    >
      <div className="container">
        {/* Fire gradient accent line */}
        <div className="projects-accent-line" />

        <h2 className="section-title">Featured Projects</h2>

        <motion.div
          className="grid grid-cols-3"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {projects.map((project, index) => (
            <motion.div
              key={index}
              className="glass projects-card"
              variants={cardVariants}
            >
              {/* Image placeholder */}
              <div className="projects-card-image">
                <span className="projects-card-initial">
                  {project.title[0]}
                </span>
              </div>

              {/* Content */}
              <div className="projects-card-content">
                <h3 className="projects-card-title">{project.title}</h3>
                <p className="projects-card-desc">{project.description}</p>

                <div className="projects-tech-row">
                  {project.tech.map((t, ti) => (
                    <span key={ti} className="projects-tech-tag">
                      {t}
                    </span>
                  ))}
                </div>

                <a href={project.link} className="projects-view-link">
                  View Project <span className="projects-link-arrow">&rarr;</span>
                </a>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      <style>{`
        .projects-accent-line {
          width: 60px;
          height: 3px;
          background: linear-gradient(135deg, #f97316, #f59e0b, #ef4444);
          margin: 0 auto 1rem auto;
          border-radius: 2px;
        }

        .projects-card {
          overflow: hidden;
          border-radius: 16px;
          transition: transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease;
        }

        .projects-card:hover {
          transform: scale(1.03);
          box-shadow: 0 12px 40px rgba(249, 115, 22, 0.15);
          border-color: rgba(249, 115, 22, 0.3);
        }

        .projects-card-image {
          height: 200px;
          background: linear-gradient(
            135deg,
            rgba(249, 115, 22, 0.15),
            rgba(245, 158, 11, 0.1),
            rgba(239, 68, 68, 0.15)
          );
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .projects-card-initial {
          font-size: 5rem;
          font-weight: 800;
          color: rgba(255, 255, 255, 0.15);
          user-select: none;
          line-height: 1;
        }

        .projects-card-content {
          padding: 1.5rem;
        }

        .projects-card-title {
          font-size: 1.2rem;
          font-weight: 700;
          color: var(--text-primary);
          margin-bottom: 0.5rem;
        }

        .projects-card-desc {
          font-size: 0.95rem;
          color: var(--text-secondary);
          margin-bottom: 1rem;
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
          line-height: 1.5;
        }

        .projects-tech-row {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
          margin-bottom: 1rem;
        }

        .projects-tech-tag {
          font-size: 0.75rem;
          padding: 0.2rem 0.6rem;
          background: rgba(249, 115, 22, 0.1);
          color: var(--accent-1);
          border: 1px solid rgba(249, 115, 22, 0.25);
          border-radius: 6px;
          line-height: 1.5;
        }

        .projects-view-link {
          display: inline-flex;
          align-items: center;
          gap: 0.25rem;
          color: var(--accent-1);
          font-weight: 600;
          font-size: 0.9rem;
          text-decoration: none;
          transition: color 0.2s ease;
        }

        .projects-view-link:hover {
          color: var(--accent-2);
        }

        .projects-link-arrow {
          display: inline-block;
          transition: transform 0.2s ease;
        }

        .projects-view-link:hover .projects-link-arrow {
          transform: translateX(4px);
        }
      `}</style>
    </section>
  );
};

export default Projects;
