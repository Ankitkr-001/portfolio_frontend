import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';

type FormStatus = 'idle' | 'loading' | 'success' | 'error';

const Contact: React.FC = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: '',
    });
    const [status, setStatus] = useState<FormStatus>('idle');
    const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (timerRef.current) {
            clearTimeout(timerRef.current);
            timerRef.current = null;
        }

        setStatus('loading');

        try {
            const response = await fetch('http://localhost:8000/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            });

            if (!response.ok) {
                throw new Error('Request failed');
            }

            setStatus('success');
            setFormData({ name: '', email: '', message: '' });

            timerRef.current = setTimeout(() => {
                setStatus('idle');
                timerRef.current = null;
            }, 3000);
        } catch {
            setStatus('error');
        }
    };

    const containerVariants = {
        hidden: {},
        visible: {
            transition: {
                staggerChildren: 0.2,
            },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.6, ease: "easeOut" as const },
        },
    };

    return (
        <section id="contact" className="section">
            <div className="container">
                <div className="contact-accent-line" />
                <h2 className="section-title">Get in Touch</h2>

                <motion.div
                    className="grid grid-cols-2"
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                >
                    {/* LEFT - Contact Info Card */}
                    <motion.div className="contact-info glass" variants={itemVariants}>
                        <h3 className="contact-info-heading">Let's Connect!</h3>
                        <p className="contact-info-description">
                            I'm always open to discussing new projects, creative ideas, or
                            opportunities to be part of your visions.
                        </p>

                        <div className="contact-methods">
                            <div className="contact-method-item">
                                <span className="contact-method-label">Email</span>
                                <a
                                    href="mailto:antitgolu123@gmail.com"
                                    className="contact-method-value"
                                >
                                    antitgolu123@gmail.com
                                </a>
                            </div>
                            <div className="contact-method-item">
                                <span className="contact-method-label">Location</span>
                                <span className="contact-method-value">Roorkee, India</span>
                            </div>
                        </div>

                        <div className="contact-social-links">
                            <a
                                href="https://linkedin.com/in/ankit0"
                                target="_blank"
                                rel="noreferrer"
                                className="contact-social-btn"
                            >
                                <svg
                                    width="16"
                                    height="16"
                                    viewBox="0 0 24 24"
                                    fill="currentColor"
                                >
                                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                                </svg>
                                <span>LinkedIn</span>
                            </a>
                            <a
                                href="https://github.com/Ankitkr-001"
                                target="_blank"
                                rel="noreferrer"
                                className="contact-social-btn"
                            >
                                <svg
                                    width="16"
                                    height="16"
                                    viewBox="0 0 24 24"
                                    fill="currentColor"
                                >
                                    <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
                                </svg>
                                <span>GitHub</span>
                            </a>
                        </div>
                    </motion.div>

                    {/* RIGHT - Contact Form */}
                    <motion.div className="contact-form-card glass" variants={itemVariants}>
                        <form className="contact-form" onSubmit={handleSubmit}>
                            <div className="contact-form-group">
                                <label htmlFor="contact-name">Name</label>
                                <input
                                    id="contact-name"
                                    type="text"
                                    name="name"
                                    required
                                    value={formData.name}
                                    onChange={handleChange}
                                    className="contact-input"
                                />
                            </div>

                            <div className="contact-form-group">
                                <label htmlFor="contact-email">Email</label>
                                <input
                                    id="contact-email"
                                    type="email"
                                    name="email"
                                    required
                                    value={formData.email}
                                    onChange={handleChange}
                                    className="contact-input"
                                />
                            </div>

                            <div className="contact-form-group">
                                <label htmlFor="contact-message">Message</label>
                                <textarea
                                    id="contact-message"
                                    name="message"
                                    required
                                    rows={5}
                                    value={formData.message}
                                    onChange={handleChange}
                                    className="contact-input contact-textarea"
                                />
                            </div>

                            {status === 'success' && (
                                <div className="contact-status-message contact-status-success">
                                    Message sent successfully!
                                </div>
                            )}

                            {status === 'error' && (
                                <div className="contact-status-message contact-status-error">
                                    Failed to send message. Please try again.
                                </div>
                            )}

                            <button
                                type="submit"
                                className="btn btn-primary contact-submit-btn"
                                disabled={status === 'loading'}
                            >
                                {status === 'loading' ? 'Sending...' : 'Send Message'}
                            </button>
                        </form>
                    </motion.div>
                </motion.div>
            </div>

            <style>{`
                .contact-accent-line {
                    width: 60px;
                    height: 3px;
                    background: linear-gradient(135deg, #f97316, #f59e0b, #ef4444);
                    margin: 0 auto 1rem auto;
                    border-radius: 2px;
                }

                .contact-info {
                    padding: 2rem;
                }

                .contact-info-heading {
                    color: var(--text-primary);
                    font-size: 1.5rem;
                    margin-bottom: 0.75rem;
                }

                .contact-info-description {
                    color: var(--text-secondary);
                    line-height: 1.7;
                    margin-bottom: 2rem;
                }

                .contact-methods {
                    margin-bottom: 2rem;
                }

                .contact-method-item {
                    display: flex;
                    flex-direction: row;
                    justify-content: space-between;
                    align-items: center;
                    border-bottom: 1px solid var(--glass-border);
                    padding-bottom: 0.75rem;
                    margin-bottom: 0.75rem;
                }

                .contact-method-label {
                    color: var(--text-dim);
                    font-size: 0.9rem;
                }

                .contact-method-value {
                    color: var(--text-primary);
                    text-decoration: none;
                }

                .contact-method-value:hover {
                    color: var(--accent-1);
                }

                .contact-social-links {
                    display: flex;
                    gap: 0.75rem;
                }

                .contact-social-btn {
                    display: inline-flex;
                    align-items: center;
                    gap: 0.5rem;
                    height: 42px;
                    padding: 0 1.25rem;
                    border-radius: 10px;
                    background: var(--glass-bg);
                    border: 1px solid var(--glass-border);
                    color: var(--text-secondary);
                    text-decoration: none;
                    font-size: 0.9rem;
                    transition: color var(--transition-fast),
                                border-color var(--transition-fast),
                                box-shadow var(--transition-fast),
                                transform var(--transition-fast);
                }

                .contact-social-btn:hover {
                    color: var(--accent-1);
                    border-color: var(--accent-1);
                    box-shadow: 0 0 15px rgba(249, 115, 22, 0.2);
                    transform: translateY(-2px);
                }

                .contact-form-card {
                    padding: 2rem;
                }

                .contact-form {
                    display: flex;
                    flex-direction: column;
                    gap: 1.25rem;
                }

                .contact-form-group {
                    display: flex;
                    flex-direction: column;
                }

                .contact-form-group label {
                    color: var(--text-dim);
                    font-size: 0.9rem;
                    margin-bottom: 0.5rem;
                }

                .contact-input {
                    width: 100%;
                    padding: 0.75rem 1rem;
                    background: transparent;
                    border: 1px solid var(--glass-border);
                    border-radius: 10px;
                    color: var(--text-primary);
                    font-family: inherit;
                    font-size: 1rem;
                    outline: none;
                    transition: border-color var(--transition-fast),
                                box-shadow var(--transition-fast);
                    box-sizing: border-box;
                }

                .contact-input:focus {
                    border-color: var(--accent-1);
                    box-shadow: 0 0 0 3px rgba(249, 115, 22, 0.1);
                }

                .contact-textarea {
                    resize: vertical;
                }

                .contact-status-message {
                    padding: 0.75rem 1rem;
                    border-radius: 10px;
                    font-size: 0.9rem;
                    text-align: center;
                }

                .contact-status-success {
                    background: rgba(34, 197, 94, 0.1);
                    color: #22c55e;
                    border: 1px solid rgba(34, 197, 94, 0.2);
                }

                .contact-status-error {
                    background: rgba(239, 68, 68, 0.1);
                    color: #ef4444;
                    border: 1px solid rgba(239, 68, 68, 0.2);
                }

                .contact-submit-btn {
                    width: 100%;
                }

                .contact-submit-btn:disabled {
                    opacity: 0.7;
                    cursor: not-allowed;
                }
            `}</style>
        </section>
    );
};

export default Contact;
