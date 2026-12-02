import { motion } from 'framer-motion';
import { Languages as LanguagesIcon } from 'lucide-react';
import SectionTitle from '../components/SectionTitle';
import { personalInfo } from '../data/personalInfo';

export default function Languages() {
  return (
    <section id="languages" className="py-16 sm:py-24">
      <div className="site-container">
        <SectionTitle
          tag="LANGUES"
          title="Langues parlées"
          subtitle="Communication professionnelle et technique."
        />

        <div className="max-w-3xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-6">
          {personalInfo.languages.map((lang, index) => (
            <motion.article
              key={lang.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              className="editorial-card p-6 sm:p-7 flex items-center gap-5"
            >
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center font-accent font-bold text-lg text-white shrink-0 shadow-md"
                style={{
                  background:
                    'linear-gradient(135deg, var(--primary) 0%, var(--accent) 100%)',
                }}
              >
                {lang.code}
              </div>

              <div>
                <div className="flex items-center gap-2 mb-1">
                  <LanguagesIcon
                    size={16}
                    style={{ color: 'var(--primary)' }}
                  />
                  <h3
                    className="font-display font-bold text-xl"
                    style={{ color: 'var(--dark)' }}
                  >
                    {lang.name}
                  </h3>
                </div>
                <p className="text-sm sm:text-base" style={{ color: 'var(--gray)' }}>
                  {lang.level}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
