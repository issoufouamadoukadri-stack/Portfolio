import { motion } from 'framer-motion';
import { Sparkles, Compass, CheckCircle2, Users } from 'lucide-react';
import SectionTitle from '../components/SectionTitle';
import { personalInfo } from '../data/personalInfo';

const iconMap = {
  Sparkles,
  Compass,
  CheckCircle2,
  Users,
};

export default function SoftSkills() {
  return (
    <section id="soft-skills" className="py-16 sm:py-24">
      <div className="site-container">
        <SectionTitle
          tag="QUALITÉS PERSONNELLES"
          title="Soft Skills"
          subtitle="Savoir-être et posture professionnelle au quotidien."
        />

        <div className="flex flex-wrap items-center justify-center gap-4 max-w-4xl mx-auto">
          {personalInfo.softSkills.map((skill, index) => {
            const Icon = iconMap[skill.icon] || Sparkles;
            return (
              <motion.div
                key={skill.label}
                initial={{ opacity: 0, scale: 0.94 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.4, delay: index * 0.07 }}
                className="font-accent inline-flex items-center gap-3 px-6 py-3.5 rounded-full text-sm sm:text-base font-medium border transition-all duration-250 hover:-translate-y-1"
                style={{
                  backgroundColor: 'var(--soft-skill-bg)',
                  color: 'var(--soft-skill-text)',
                  borderColor: 'var(--soft-skill-border)',
                  boxShadow: 'var(--card-shadow)',
                }}
              >
                <Icon
                  size={18}
                  style={{ color: 'var(--primary)' }}
                  className="shrink-0"
                />
                <span>{skill.label}</span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
