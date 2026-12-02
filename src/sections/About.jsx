import { motion } from 'framer-motion';
import { GraduationCap, Cpu, Layers, Code2, FileDown } from 'lucide-react';
import SectionTitle from '../components/SectionTitle';
import profilePhoto from '../assets/profile-photo.png';
import { personalInfo } from '../data/personalInfo';
import { projects } from '../data/projects';
import { skillCategories } from '../data/skills';
import { certifications } from '../data/certifications';

export default function About() {
  const openSourceCount = projects.filter((p) => Boolean(p.githubUrl)).length;

  const factualHighlights = [
    { value: String(projects.length), label: 'Projets présentés' },
    { value: String(openSourceCount), label: 'Dépôts GitHub' },
    { value: String(skillCategories.length), label: 'Domaines techniques' },
    { value: String(certifications.length), label: 'Certification Kaggle' },
  ];

  return (
    <section id="about" className="py-20 sm:py-28">
      <div className="site-container">
        <div className="grid grid-cols-1 lg:grid-cols-[0.9fr_1.15fr] gap-10 lg:gap-14 items-start">
          {/* Left Sticky Column matching d3zy.me */}
          <div className="lg:sticky lg:top-28">
            <SectionTitle
              align="left"
              tag="À PROPOS"
              title="Concevoir des solutions utiles et intelligentes"
            />

            {/* Editorial Visual Profile Card */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5 }}
              className="editorial-card p-6 sm:p-7"
            >
              <div className="flex items-center gap-4 mb-5">
                <div
                  className="w-18 h-18 rounded-2xl overflow-hidden shrink-0 shadow-lg border-2"
                  style={{ borderColor: 'var(--primary)' }}
                >
                  <img
                    src={profilePhoto}
                    alt={`Portrait professionnel de ${personalInfo.fullName}`}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div>
                  <h3
                    className="font-display font-bold text-xl"
                    style={{ color: 'var(--dark)' }}
                  >
                    {personalInfo.fullName}
                  </h3>
                  <p className="text-sm" style={{ color: 'var(--primary)' }}>
                    {personalInfo.institution}
                  </p>
                </div>
              </div>

              <div className="space-y-3 text-sm" style={{ color: 'var(--gray)' }}>
                <div className="flex items-center gap-3">
                  <GraduationCap
                    size={18}
                    className="shrink-0"
                    style={{ color: 'var(--primary)' }}
                  />
                  <span>
                    Master Systèmes Distribués &amp; Intelligence Artificielle
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <Code2
                    size={18}
                    className="shrink-0"
                    style={{ color: 'var(--secondary)' }}
                  />
                  <span>Développement Web Full-Stack (Laravel, React, PHP)</span>
                </div>
                <div className="flex items-center gap-3">
                  <Cpu
                    size={18}
                    className="shrink-0"
                    style={{ color: 'var(--primary)' }}
                  />
                  <span>Systèmes RAG, LLM, Machine Learning &amp; n8n</span>
                </div>
                <div className="flex items-center gap-3">
                  <Layers
                    size={18}
                    className="shrink-0"
                    style={{ color: 'var(--secondary)' }}
                  />
                  <span>Docker, PostgreSQL, MySQL &amp; SIG (Leaflet)</span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Narrative + Factual Highlights */}
          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55 }}
              className="editorial-card p-7 sm:p-9"
            >
              <h3
                className="font-display font-bold text-2xl sm:text-3xl mb-5"
                style={{ color: 'var(--secondary)' }}
              >
                Mon parcours
              </h3>

              <div
                className="space-y-4 text-[0.98rem] sm:text-base leading-relaxed"
                style={{ color: 'var(--gray)' }}
              >
                {personalInfo.aboutParagraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              {/* CV Download Buttons (FR / EN) matching d3zy.me */}
              <div className="mt-7 pt-6 border-t flex flex-wrap items-center gap-3.5" style={{ borderColor: 'var(--border-color)' }}>
                <a
                  href={personalInfo.cvLinks.fr}
                  download="CV_Amadou_Kadri_Issoufou_FR.pdf"
                  className="btn-primary-pill !py-3 !px-6 text-sm"
                >
                  <FileDown size={17} />
                  <span>Télécharger CV (FR)</span>
                </a>

                <a
                  href={personalInfo.cvLinks.en}
                  download="CV_Amadou_Kadri_Issoufou_EN.pdf"
                  className="btn-secondary-pill !py-3 !px-6 text-sm"
                >
                  <FileDown size={17} />
                  <span>Download CV (EN)</span>
                </a>
              </div>
            </motion.div>

            {/* Factual Highlights card inspired by d3zy.me .about-highlights */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: 0.1 }}
              className="editorial-card p-7 sm:p-8"
            >
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 text-center">
                {factualHighlights.map((item) => (
                  <div key={item.label} className="flex flex-col items-center">
                    <strong
                      className="font-display font-bold leading-none mb-2"
                      style={{
                        fontSize: 'clamp(1.75rem, 3.5vw, 2.35rem)',
                        background:
                          'linear-gradient(135deg, var(--primary), var(--accent))',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                      }}
                    >
                      {item.value}
                    </strong>
                    <span
                      className="font-accent text-xs uppercase tracking-[1.2px]"
                      style={{ color: 'var(--gray)' }}
                    >
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
