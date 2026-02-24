import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface NavLink {
  label: string;
  href: string;
}

const navLinks: NavLink[] = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileMenuOpen]);

  const handleNavClick = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
      setIsMobileMenuOpen(false);
    },
    []
  );

  const toggleMobileMenu = useCallback(() => {
    setIsMobileMenuOpen((prev) => !prev);
  }, []);

  // Animation variants for the mobile overlay
  const overlayVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
    exit: { opacity: 0 },
  };

  // Animation variants for the mobile menu container
  const menuVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        when: 'beforeChildren',
        staggerChildren: 0.08,
        delayChildren: 0.15,
      },
    },
    exit: {
      opacity: 0,
      transition: {
        when: 'afterChildren',
        staggerChildren: 0.04,
        staggerDirection: -1,
      },
    },
  };

  // Animation variants for each mobile link
  const linkVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4, ease: "easeOut" as const },
    },
    exit: {
      opacity: 0,
      y: -20,
      transition: { duration: 0.25, ease: "easeOut" as const },
    },
  };

  return (
    <>
      <nav
        className={`navbar ${isScrolled ? 'navbar--scrolled' : ''} ${
          isMobileMenuOpen ? 'navbar--menu-open' : ''
        }`}
      >
        <div className="container nav-container">
          <a
            href="#home"
            className="nav-logo text-gradient"
            onClick={(e) => handleNavClick(e, '#home')}
          >
            Ankit.dev
          </a>

          {/* Desktop nav links */}
          <div className="nav-links-desktop">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="nav-link"
                onClick={(e) => handleNavClick(e, link.href)}
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Mobile hamburger button */}
          <button
            className={`hamburger ${isMobileMenuOpen ? 'hamburger--active' : ''}`}
            onClick={toggleMobileMenu}
            aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isMobileMenuOpen}
          >
            <span className="hamburger__bar" />
            <span className="hamburger__bar" />
            <span className="hamburger__bar" />
          </button>
        </div>
      </nav>

      {/* Mobile fullscreen overlay menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            className="mobile-overlay"
            variants={overlayVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            transition={{ duration: 0.3, ease: "easeOut" as const }}
          >
            <motion.div
              className="mobile-menu"
              variants={menuVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
            >
              {navLinks.map((link) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  className="mobile-menu__link"
                  variants={linkVariants}
                  onClick={(e) => handleNavClick(e, link.href)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.97 }}
                >
                  {link.label}
                </motion.a>
              ))}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        /* ===== Navbar Base ===== */
        .navbar {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          z-index: 1000;
          padding: 1.5rem 0;
          background: transparent;
          transition: padding var(--transition-fast),
                      background var(--transition-fast),
                      border-color var(--transition-fast);
          border-bottom: 1px solid transparent;
        }

        .navbar--scrolled {
          padding: 1rem 0;
          background: rgba(10, 10, 10, 0.85);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          border-bottom-color: var(--glass-border);
        }

        .navbar--menu-open {
          background: rgba(10, 10, 10, 0.95);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
        }

        /* ===== Nav Container ===== */
        .nav-container {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        /* ===== Logo ===== */
        .nav-logo {
          font-weight: 800;
          font-size: 1.5rem;
          letter-spacing: 2px;
          text-decoration: none;
          position: relative;
          z-index: 1001;
        }

        /* ===== Desktop Links ===== */
        .nav-links-desktop {
          display: flex;
          gap: 2.5rem;
        }

        .nav-link {
          font-size: 0.9rem;
          font-weight: 500;
          color: var(--text-secondary);
          text-decoration: none;
          transition: color var(--transition-fast);
          position: relative;
        }

        .nav-link::after {
          content: '';
          position: absolute;
          bottom: -4px;
          left: 0;
          width: 0;
          height: 2px;
          background: var(--gradient-fire);
          transition: width var(--transition-fast);
        }

        .nav-link:hover {
          color: var(--accent-1);
        }

        .nav-link:hover::after {
          width: 100%;
        }

        /* ===== Hamburger Button ===== */
        .hamburger {
          display: none;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          gap: 5px;
          background: none;
          border: none;
          cursor: pointer;
          padding: 8px;
          z-index: 1001;
          position: relative;
        }

        .hamburger__bar {
          display: block;
          width: 26px;
          height: 2px;
          background: var(--text-primary);
          border-radius: 2px;
          transition: transform var(--transition-fast),
                      opacity var(--transition-fast),
                      background var(--transition-fast);
          transform-origin: center;
        }

        /* Animate bars to X */
        .hamburger--active .hamburger__bar:nth-child(1) {
          transform: translateY(7px) rotate(45deg);
          background: var(--accent-1);
        }

        .hamburger--active .hamburger__bar:nth-child(2) {
          opacity: 0;
          transform: scaleX(0);
        }

        .hamburger--active .hamburger__bar:nth-child(3) {
          transform: translateY(-7px) rotate(-45deg);
          background: var(--accent-1);
        }

        /* ===== Mobile Fullscreen Overlay ===== */
        .mobile-overlay {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          z-index: 999;
          background: rgba(10, 10, 10, 0.95);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .mobile-menu {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 2rem;
        }

        .mobile-menu__link {
          font-size: 2rem;
          font-weight: 700;
          color: var(--text-secondary);
          text-decoration: none;
          letter-spacing: 1px;
          transition: color var(--transition-fast);
          position: relative;
        }

        .mobile-menu__link::after {
          content: '';
          position: absolute;
          bottom: -4px;
          left: 50%;
          transform: translateX(-50%);
          width: 0;
          height: 2px;
          background: var(--gradient-fire);
          transition: width var(--transition-fast);
        }

        .mobile-menu__link:hover {
          color: var(--accent-1);
        }

        .mobile-menu__link:hover::after {
          width: 60%;
        }

        /* ===== Responsive ===== */
        @media (max-width: 768px) {
          .nav-links-desktop {
            display: none;
          }

          .hamburger {
            display: flex;
          }
        }

        @media (min-width: 769px) {
          .mobile-overlay {
            display: none !important;
          }
        }
      `}</style>
    </>
  );
};

export default Navbar;
