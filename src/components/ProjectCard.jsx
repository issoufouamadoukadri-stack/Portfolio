import { motion } from 'framer-motion';
import {
  Github,
  ExternalLink,
  MapPinned,
  Award,
  MessageSquareHeart,
  LineChart,
  LayoutTemplate,
  CarFront,
  Building2,
  Info,
} from 'lucide-react';

const iconMap = {
  MapPinned,
  Award,
  MessageSquareHeart,
  LineChart,
  LayoutTemplate,
  CarFront,
};

export default function ProjectCard({ project, index }) {
  const Icon = iconMap[project.icon] || LayoutTemplate;

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className="editorial-card overflow-hidden flex flex-col h-full group"
    >
      {/* Gradient header matching d3zy.me project cards */}
      <div
        className="relative h-40 px-6 flex flex-col items-center justify-center overflow-hidden shrink-0"
        style={{
          background: 'linear-gradient(135deg, var(--primary) 0%, var(--accent) 100%)',
        }}
      >
        {/* Subtle decorative circles inside card header */}
        <div
          aria-hidden="true"
          className="absolute -top-8 -right-8 w-28 h-28 rounded-full bg-white/15 transition-transform duration-500 group-hover:scale-125"
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-10 -left-8 w-24 h-24 rounded-full bg-black/10 transition-transform duration-500 group-hover:scale-110"
        />

        {/* Top context badge */}
        <span className="font-accent absolute top-3.5 left-4 text-[0.7rem] font-semibold uppercase tracking-wider px-3 py-1 rounded-full bg-black/25 text-white backdrop-blur-xs">
          {project.context}
        </span>

        {project.company && (
          <span className="font-accent absolute top-3.5 right-4 inline-flex items-center gap-1 text-[0.7rem] font-medium px-2.5 py-1 rounded-full bg-white/20 text-white backdrop-blur-xs">
            <Building2 size={12} />
            {project.company}
          </span>
        )}

        <div className="w-15 h-15 rounded-2xl bg-white/20 backdrop-blur-xs flex items-center justify-center text-white shadow-sm transition-transform duration-300 group-hover:scale-110">
          <Icon size={30} strokeWidth={1.9} />
        </div>

        <span className="font-accent mt-2.5 text-xs font-medium tracking-wide text-white/95">
          {project.visualTag}
        </span>
      </div>

      {/* Card Body */}
      <div className="p-6 sm:p-7 flex flex-col flex-1">
        <div
          className="font-accent text-xs font-semibold uppercase tracking-[1.6px] mb-2"
          style={{ color: 'var(--primary)' }}
        >
          {project.context}
          {project.company ? ` • ${project.company}` : ''}
        </div>

        <h3
          className="font-display font-bold mb-3 tracking-[-0.01em]"
          style={{
            fontSize: 'clamp(1.15rem, 2.2vw, 1.42rem)',
            lineHeight: 1.3,
            color: 'var(--dark)',
          }}
        >
          {project.title}
        </h3>

        <p
          className="text-[0.95rem] leading-relaxed mb-4"
          style={{ color: 'var(--gray)' }}
        >
          {project.description}
        </p>

        {project.disclaimer && (
          <div
            className="mb-4 p-3 rounded-xl text-xs leading-relaxed flex items-start gap-2 border"
            style={{
              backgroundColor: 'var(--tag-bg)',
              borderColor: 'rgba(255, 140, 97, 0.35)',
              color: 'var(--tag-text)',
            }}
          >
            <Info size={15} className="shrink-0 mt-0.5" />
            <span>{project.disclaimer}</span>
          </div>
        )}

        {/* Features / Travaux réalisés */}
        <ul className="space-y-1.5 mb-5 flex-1">
          {project.features.map((feature) => (
            <li
              key={feature}
              className="flex items-start gap-2 text-[0.86rem] leading-snug"
              style={{ color: 'var(--gray)' }}
            >
              <span
                aria-hidden="true"
                className="font-bold mt-0.5 shrink-0"
                style={{ color: 'var(--primary)' }}
              >
                •
              </span>
              <span>{feature}</span>
            </li>
          ))}
        </ul>

        {/* Tech tags */}
        <div className="flex flex-wrap gap-2 mb-5">
          {project.technologies.map((tech) => (
            <span key={tech} className="tech-tag">
              {tech}
            </span>
          ))}
        </div>

        {/* Action buttons (only if repo or demo actually exists) */}
        {(project.githubUrl || project.demoUrl) && (
          <div className="pt-2 flex flex-wrap gap-3 mt-auto">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-accent inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:opacity-95 w-full sm:w-auto"
                style={{ backgroundColor: 'var(--secondary)' }}
              >
                <Github size={17} />
                <span>Voir le code source</span>
              </a>
            )}

            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-accent inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold border transition-all duration-200 hover:-translate-y-0.5 w-full sm:w-auto"
                style={{
                  borderColor: 'var(--primary)',
                  color: 'var(--primary)',
                }}
              >
                <ExternalLink size={17} />
                <span>Voir la démonstration</span>
              </a>
            )}
          </div>
        )}
      </div>
    </motion.article>
  );
}
