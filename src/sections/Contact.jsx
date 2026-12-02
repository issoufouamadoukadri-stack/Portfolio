import { motion } from 'framer-motion';
import { Phone, Mail, Linkedin, Github, MapPin } from 'lucide-react';
import SectionTitle from '../components/SectionTitle';
import ContactForm from '../components/ContactForm';
import profilePhoto from '../assets/profile-photo.png';
import { personalInfo } from '../data/personalInfo';

export default function Contact() {
  const contactItems = [
    {
      label: 'Téléphone 1',
      value: personalInfo.phones[0],
      href: `tel:${personalInfo.phones[0]}`,
      icon: Phone,
      external: false,
    },
    {
      label: 'Téléphone 2',
      value: personalInfo.phones[1],
      href: `tel:${personalInfo.phones[1]}`,
      icon: Phone,
      external: false,
    },
    {
      label: 'Email',
      value: personalInfo.email,
      href: `mailto:${personalInfo.email}`,
      icon: Mail,
      external: false,
    },
    {
      label: 'LinkedIn',
      value: 'linkedin.com/in/issoufou-amadou-kadri',
      href: personalInfo.linkedin,
      icon: Linkedin,
      external: true,
    },
    {
      label: 'GitHub',
      value: 'github.com/issoufouamadoukadri-stack',
      href: personalInfo.github,
      icon: Github,
      external: true,
    },
  ];

  return (
    <section id="contact" className="py-20 sm:py-28">
      <div className="site-container">
        <SectionTitle
          tag="RESTONS EN CONTACT"
          title="Contact"
          subtitle="N'hésitez pas à me contacter par téléphone, email ou via le formulaire pour toute collaboration, projet ou opportunité."
        />

        <div className="grid grid-cols-1 lg:grid-cols-[0.95fr_1.15fr] gap-8 items-stretch">
          {/* Left Contact Info Card matching d3zy.me */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="editorial-card p-6 sm:p-8 flex flex-col items-center text-center"
          >
            {/* Circular Portrait with orange border & glow matching d3zy.me */}
            <div
              className="w-40 h-40 sm:w-48 sm:h-48 rounded-full overflow-hidden mb-6 select-none shrink-0"
              style={{
                border: '4px solid var(--primary)',
                boxShadow: '0 10px 40px rgba(255, 107, 53, 0.28)',
              }}
            >
              <img
                src={profilePhoto}
                alt={`Photo professionnelle de ${personalInfo.fullName}`}
                className="w-full h-full object-cover object-top"
              />
            </div>

            <h3
              className="font-display font-bold text-2xl mb-1.5"
              style={{ color: 'var(--dark)' }}
            >
              {personalInfo.fullName}
            </h3>

            <p className="text-sm mb-2" style={{ color: 'var(--gray)' }}>
              {personalInfo.title}
            </p>

            <p
              className="inline-flex items-center gap-1.5 text-xs font-accent mb-6"
              style={{ color: 'var(--primary)' }}
            >
              <MapPin size={14} />
              <span>{personalInfo.institution}</span>
            </p>

            {/* Stacked soft-tinted info rows */}
            <div className="w-full space-y-3 text-left mt-auto">
              {contactItems.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    target={item.external ? '_blank' : undefined}
                    rel={item.external ? 'noopener noreferrer' : undefined}
                    className="flex items-center gap-3.5 p-3.5 rounded-2xl border transition-all duration-200 hover:-translate-y-0.5"
                    style={{
                      backgroundColor: 'var(--surface-tag)',
                      borderColor: 'var(--border-color)',
                    }}
                  >
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 text-white"
                      style={{
                        background:
                          'linear-gradient(135deg, var(--primary) 0%, var(--accent) 100%)',
                      }}
                    >
                      <Icon size={18} />
                    </div>
                    <div className="min-w-0">
                      <span
                        className="font-accent block text-[0.7rem] uppercase tracking-wider"
                        style={{ color: 'var(--muted)' }}
                      >
                        {item.label}
                      </span>
                      <span
                        className="block text-sm font-medium truncate"
                        style={{ color: 'var(--dark)' }}
                      >
                        {item.value}
                      </span>
                    </div>
                  </a>
                );
              })}
            </div>
          </motion.div>

          {/* Right Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <ContactForm />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
