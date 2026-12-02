import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Mail, Github, Linkedin, Phone, MapPin } from 'lucide-react';
import { personalInfo } from '../data/personalInfo';

export default function Hero() {
  const roles = personalInfo.heroTypewriterRoles;
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = roles[roleIndex];
    let timeout;

    if (!isDeleting && displayedText.length < currentRole.length) {
      timeout = setTimeout(() => {
        setDisplayedText(currentRole.slice(0, displayedText.length + 1));
      }, 55);
    } else if (!isDeleting && displayedText.length === currentRole.length) {
      timeout = setTimeout(() => {
        setIsDeleting(true);
      }, 1900);
    } else if (isDeleting && displayedText.length > 0) {
      timeout = setTimeout(() => {
        setDisplayedText(currentRole.slice(0, displayedText.length - 1));
      }, 30);
    } else if (isDeleting && displayedText.length === 0) {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }

    return () => clearTimeout(timeout);
  }, [displayedText, isDeleting, roleIndex, roles]);

  return (
    <section
      id="hero"
      className="min-h-[94vh] flex items-center pt-28 pb-16 sm:pt-32 sm:pb-24"
    >
      <div className="site-container w-full">
        <div className="max-w-4xl">
          {/* Status / Location pill matching d3zy.me */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="inline-flex items-center gap-2 rounded-full px-4 py-2 mb-7 shadow-md"
            style={{
              background: 'linear-gradient(135deg, var(--primary) 0%, var(--accent) 100%)',
              color: '#FFFFFF',
            }}
          >
            <MapPin size={15} className="shrink-0" />
            <span
              className="font-accent font-medium tracking-[0.5px]"
              style={{ fontSize: 'clamp(0.78rem, 1.6vw, 0.92rem)' }}
            >
              {personalInfo.shortTitle}
            </span>
          </motion.div>

          {/* Main H1 with 2-tone Playfair Display matching d3zy.me */}
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display font-bold tracking-[-0.02em] mb-4"
            style={{
              fontSize: 'clamp(2.5rem, 6.8vw, 5rem)',
              lineHeight: 1.08,
              color: 'var(--dark)',
            }}
          >
            {personalInfo.firstName}{' '}
            <span style={{ color: 'var(--primary)' }}>
              {personalInfo.lastName}
            </span>
          </motion.h1>

          {/* Exact professional title */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.18 }}
            className="font-body font-semibold text-lg sm:text-xl md:text-2xl mb-3"
            style={{ color: 'var(--dark)' }}
          >
            {personalInfo.title}
          </motion.p>

          {/* Typewriter subtitle matching d3zy.me */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.24 }}
            className="font-accent text-base sm:text-lg min-h-[1.8rem] mb-7 flex items-center"
            style={{ color: 'var(--primary)' }}
            aria-live="polite"
          >
            <span>{displayedText}</span>
            <span
              aria-hidden="true"
              className="cursor-blink inline-block ml-0.5 font-bold"
            >
              |
            </span>
          </motion.div>

          {/* Exact Hero presentation text */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-base sm:text-lg leading-relaxed max-w-2xl mb-9"
            style={{ color: 'var(--gray)' }}
          >
            {personalInfo.heroPresentation}
          </motion.p>

          {/* Two primary CTA buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.36 }}
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mb-10"
          >
            <a href="#projects" className="btn-primary-pill w-full sm:w-auto">
              <span>Découvrir mes projets</span>
              <ArrowRight size={18} />
            </a>

            <a href="#contact" className="btn-secondary-pill w-full sm:w-auto">
              <Mail size={18} />
              <span>Me contacter</span>
            </a>
          </motion.div>

          {/* Identity links: GitHub, LinkedIn, Email, Phone */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.44 }}
            className="flex flex-wrap items-center gap-3 pt-4 border-t"
            style={{ borderColor: 'var(--border-color)' }}
          >
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="font-accent inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm border transition-all duration-200 hover:-translate-y-0.5"
              style={{
                backgroundColor: 'var(--surface)',
                borderColor: 'var(--border-color)',
                color: 'var(--dark)',
              }}
            >
              <Github size={16} style={{ color: 'var(--primary)' }} />
              <span>GitHub</span>
            </a>

            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="font-accent inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm border transition-all duration-200 hover:-translate-y-0.5"
              style={{
                backgroundColor: 'var(--surface)',
                borderColor: 'var(--border-color)',
                color: 'var(--dark)',
              }}
            >
              <Linkedin size={16} style={{ color: 'var(--secondary)' }} />
              <span>LinkedIn</span>
            </a>

            <a
              href={`mailto:${personalInfo.email}`}
              className="font-accent inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm border transition-all duration-200 hover:-translate-y-0.5"
              style={{
                backgroundColor: 'var(--surface)',
                borderColor: 'var(--border-color)',
                color: 'var(--gray)',
              }}
            >
              <Mail size={15} style={{ color: 'var(--primary)' }} />
              <span>{personalInfo.email}</span>
            </a>

            <a
              href={`tel:${personalInfo.phones[0]}`}
              className="font-accent inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm border transition-all duration-200 hover:-translate-y-0.5"
              style={{
                backgroundColor: 'var(--surface)',
                borderColor: 'var(--border-color)',
                color: 'var(--gray)',
              }}
            >
              <Phone size={15} style={{ color: 'var(--primary)' }} />
              <span>{personalInfo.phones[0]}</span>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
