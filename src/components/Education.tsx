import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { getResume } from '../api/resume';

interface EduData {
    title: string;
    organization: string;
    period: string;
    description: string;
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
    hidden: { opacity: 0, x: -30 },
    visible: {
        opacity: 1,
        x: 0,
        transition: { duration: 0.5, ease: "easeOut" as const },
    },
};

const Education: React.FC = () => {
    const [education, setEducation] = useState<EduData[]>([]);

    useEffect(() => {
        getResume()
            .then((sections) => {
                const edu = sections.filter((s: any) => s.category === 'Education');
                if (edu.length > 0) {
                    setEducation(
                        edu.map((s: any) => ({
                            title: s.title,
                            organization: s.organization,
                            period: s.date_range,
                            description: s.content,
                        }))
                    );
                } else {
                    setEducation([]);
                }
            })
            .catch(() => {
                setEducation([]);
            });
    }, []);

    if (education.length === 0) return null;

    return (
        <section id="education" className="section">
            <div className="container">
                <div className="edu-header">
                    <div className="edu-accent-line" />
                    <h2 className="section-title">Academic Background</h2>
                </div>

                <motion.div
                    className="edu-stack"
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                >
                    {education.map((edu, index) => (
                        <motion.div
                            key={index}
                            className="edu-card glass"
                            variants={cardVariants}
                        >
                            <div className="edu-card-top">
                                <div className="edu-card-info">
                                    <h3 className="edu-title">{edu.title}</h3>
                                    <span className="edu-org">{edu.organization}</span>
                                </div>
                                <span className="edu-period">{edu.period}</span>
                            </div>
                            {edu.description && (
                                <p className="edu-desc">{edu.description}</p>
                            )}
                        </motion.div>
                    ))}
                </motion.div>
            </div>

            <style>{`
                .edu-header {
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    margin-bottom: 3rem;
                }

                .edu-accent-line {
                    width: 60px;
                    height: 3px;
                    background: linear-gradient(135deg, #f97316, #f59e0b, #ef4444);
                    border-radius: 2px;
                    margin-bottom: 1.25rem;
                }

                .edu-header .section-title {
                    margin-bottom: 0;
                }

                .edu-stack {
                    max-width: 800px;
                    margin: 0 auto;
                    display: flex;
                    flex-direction: column;
                    gap: 1.25rem;
                }

                .edu-card {
                    border-left: 4px solid var(--accent-2, #f59e0b);
                    padding: 1.5rem 2rem;
                    transition: transform 0.3s ease, background 0.3s ease;
                }

                .edu-card:hover {
                    transform: translateX(8px);
                    background: rgba(255, 255, 255, 0.04);
                }

                .edu-card-top {
                    display: flex;
                    align-items: flex-start;
                    justify-content: space-between;
                    gap: 1rem;
                }

                .edu-card-info {
                    display: flex;
                    flex-direction: column;
                    gap: 0.25rem;
                }

                .edu-title {
                    font-size: 1.3rem;
                    font-weight: 700;
                    color: var(--text-primary, #fafafa);
                    margin: 0;
                    line-height: 1.3;
                }

                .edu-org {
                    font-size: 1rem;
                    font-weight: 500;
                    color: var(--accent-1, #f97316);
                }

                .edu-period {
                    font-size: 0.85rem;
                    padding: 0.3rem 0.85rem;
                    background: rgba(245, 158, 11, 0.1);
                    color: var(--accent-2, #f59e0b);
                    border: 1px solid rgba(245, 158, 11, 0.2);
                    border-radius: 999px;
                    white-space: nowrap;
                    line-height: 1.4;
                    flex-shrink: 0;
                    align-self: flex-start;
                }

                .edu-desc {
                    color: var(--text-secondary, #a1a1aa);
                    line-height: 1.7;
                    margin: 0.75rem 0 0 0;
                    font-size: 0.95rem;
                }

                @media (max-width: 768px) {
                    .edu-card-top {
                        flex-direction: column;
                        gap: 0.5rem;
                    }

                    .edu-period {
                        align-self: flex-start;
                    }

                    .edu-card {
                        padding: 1.25rem 1.5rem;
                    }
                }
            `}</style>
        </section>
    );
};

export default Education;
