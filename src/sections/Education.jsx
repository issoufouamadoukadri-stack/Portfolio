import { motion } from 'framer-motion';
import { GraduationCap, MapPin } from 'lucide-react';
import SectionTitle from '../components/SectionTitle';
import { educationTimeline } from '../data/education';

export default function Education() {
  return (
    <section id="education" className="py-20 sm:py-28">
      <div className="site-container">
        <SectionTitle
          tag="PARCOURS ACADÉMIQUE"
          title="Formation"
          subtitle="Un parcours universitaire orienté vers l'ingénierie informatique, les systèmes distribués et l'intelligence artificielle."
        />

        <div className="max-w-4xl mx-auto relative">
          {/* Vertical Timeline Line */}
          <div
            aria-hidden="true"
            className="hidden sm:block absolute left-5 top-4 bottom-4 w-0.5"
            style={{ backgroundColor: 'var(--border-color)' }}
          />

          <div className="space-y-6">
            {educationTimeline.map((item, index) => (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                className="relative sm:pl-14"
              >
                {/* Timeline Dot */}
                <div
                  aria-hidden="true"
                  className="hidden sm:flex absolute left-[11px] top-8 w-5 h-5 rounded-full items-center justify-center border-2 z-10"
                  style={{
                    backgroundColor: item.current
                      ? 'var(--primary)'
                      : 'var(--surface)',
                    borderColor: 'var(--primary)',
                  }}
                >
                  {item.current && (
                    <span className="w-2 h-2 rounded-full bg-white" />
                  )}
                </div>

                {/* Card styled after d3zy.me experience cards with thick left orange accent border */}
                <div
                  className="editorial-card p-6 sm:p-8"
                  style={{
                    borderLeft: '4px solid var(--primary)',
                  }}
                >
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-3">
                    <div className="flex items-center gap-2.5">
                      <GraduationCap
                        size={22}
                        className="shrink-0"
                        style={{ color: 'var(--primary)' }}
                      />
                      <h3
                        className="font-display font-bold tracking-[-0.01em]"
                        style={{
                          fontSize: 'clamp(1.15rem, 2.5vw, 1.55rem)',
                          color: 'var(--secondary)',
                        }}
                      >
                        {item.degree}
                      </h3>
                    </div>

                    <span
                      className="font-accent inline-flex items-center self-start sm:self-auto px-3.5 py-1 rounded-full font-semibold text-xs sm:text-sm text-white shrink-0"
                      style={{
                        background:
                          'linear-gradient(135deg, var(--primary) 0%, var(--accent) 100%)',
                      }}
                    >
                      {item.period}
                    </span>
                  </div>

                  <p
                    className="flex items-center gap-2 text-sm sm:text-base"
                    style={{ color: 'var(--gray)' }}
                  >
                    <MapPin
                      size={16}
                      className="shrink-0"
                      style={{ color: 'var(--primary)' }}
                    />
                    <span>{item.institution}</span>
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
