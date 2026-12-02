import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import SectionTitle from '../components/SectionTitle';
import ProjectCard from '../components/ProjectCard';
import { projects, projectFilters } from '../data/projects';

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('all');

  const filteredProjects =
    activeFilter === 'all'
      ? projects
      : projects.filter((project) => project.category === activeFilter);

  return (
    <section id="projects" className="py-20 sm:py-28">
      <div className="site-container">
        <SectionTitle
          tag="PORTFOLIO"
          title="Mes Projets"
          subtitle="Six réalisations professionnelles, personnelles et académiques mêlant ingénierie logicielle full-stack, cartographie, automatisation et intelligence artificielle."
        />

        {/* Interactive Filter Pills */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45 }}
          className="flex flex-wrap items-center justify-center gap-3 mb-12"
          role="tablist"
          aria-label="Filtrer les projets par contexte"
        >
          {projectFilters.map((filter) => {
            const isActive = activeFilter === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveFilter(filter.id)}
                className="font-accent px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold tracking-wide transition-all duration-250 cursor-pointer border"
                style={
                  isActive
                    ? {
                        background:
                          'linear-gradient(135deg, var(--primary) 0%, var(--accent) 100%)',
                        color: '#FFFFFF',
                        borderColor: 'transparent',
                        boxShadow: 'var(--glow-primary)',
                      }
                    : {
                        backgroundColor: 'var(--surface)',
                        color: 'var(--gray)',
                        borderColor: 'var(--border-color)',
                      }
                }
              >
                {filter.label}
              </button>
            );
          })}
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
