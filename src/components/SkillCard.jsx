import { motion } from 'framer-motion';
import {
  Server,
  BarChart3,
  BrainCircuit,
  MapPin,
  PieChart,
  Database,
} from 'lucide-react';

const iconMap = {
  Server,
  BarChart3,
  BrainCircuit,
  MapPin,
  PieChart,
  Database,
};

export default function SkillCard({ category, index }) {
  const Icon = iconMap[category.icon] || Server;

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay: index * 0.06 }}
      className="skill-card-surface p-7 flex flex-col"
    >
      <div className="flex items-center gap-4 mb-6">
        <div
          className="w-13 h-13 rounded-2xl flex items-center justify-center shrink-0 shadow-md"
          style={{
            background: 'linear-gradient(135deg, var(--primary) 0%, var(--accent) 100%)',
            color: '#FFFFFF',
          }}
        >
          <Icon size={24} />
        </div>

        <div>
          <span
            className="font-accent text-xs uppercase tracking-[1.8px] block mb-0.5"
            style={{ color: 'var(--primary)' }}
          >
            Catégorie {category.code}
          </span>
          <h3
            className="font-accent font-bold tracking-[0.3px]"
            style={{
              fontSize: 'clamp(1rem, 1.8vw, 1.18rem)',
              color: 'var(--dark)',
            }}
          >
            {category.title}
          </h3>
        </div>
      </div>

      <ul className="divide-y" style={{ borderColor: 'var(--border-color)' }}>
        {category.skills.map((skill) => (
          <li
            key={skill}
            className="py-2.5 first:pt-1 last:pb-0 flex items-center gap-2.5 text-[0.95rem]"
            style={{
              color: 'var(--gray)',
              borderColor: 'var(--border-color)',
            }}
          >
            <span
              aria-hidden="true"
              className="text-sm font-bold shrink-0"
              style={{ color: 'var(--primary)' }}
            >
              ▸
            </span>
            <span>{skill}</span>
          </li>
        ))}
      </ul>
    </motion.article>
  );
}
