import { Github, Linkedin, Mail, Phone, ArrowUp } from 'lucide-react';
import { personalInfo } from '../data/personalInfo';

export default function Footer() {
  const year = new Date().getFullYear();

  const socialLinks = [
    {
      label: 'GitHub',
      href: personalInfo.github,
      icon: Github,
      external: true,
    },
    {
      label: 'LinkedIn',
      href: personalInfo.linkedin,
      icon: Linkedin,
      external: true,
    },
    {
      label: 'Email',
      href: `mailto:${personalInfo.email}`,
      icon: Mail,
      external: false,
    },
    {
      label: 'Téléphone',
      href: `tel:${personalInfo.phones[0]}`,
      icon: Phone,
      external: false,
    },
  ];

  return (
    <footer
      className="py-12 border-t"
      style={{
        backgroundColor: 'var(--footer-bg)',
        borderColor: 'var(--footer-border)',
        color: '#FFFBF5',
      }}
    >
      <div className="site-container flex flex-col items-center text-center gap-6">
        <div>
          <p className="font-display italic text-2xl font-bold tracking-wide">
            {personalInfo.firstName}{' '}
            <span style={{ color: 'var(--primary)' }}>{personalInfo.lastName}</span>
          </p>
          <p className="mt-1.5 text-sm text-[#C9D1D9]">{personalInfo.title}</p>
        </div>

        <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-[#C9D1D9]">
          <a href="#about" className="hover:text-[#FF8C61] transition-colors">
            À propos
          </a>
          <a href="#skills" className="hover:text-[#FF8C61] transition-colors">
            Compétences
          </a>
          <a href="#projects" className="hover:text-[#FF8C61] transition-colors">
            Projets
          </a>
          <a href="#education" className="hover:text-[#FF8C61] transition-colors">
            Formation
          </a>
          <a href="#certifications" className="hover:text-[#FF8C61] transition-colors">
            Certifications
          </a>
          <a href="#contact" className="hover:text-[#FF8C61] transition-colors">
            Contact
          </a>
        </div>

        <div className="flex items-center justify-center gap-4">
          {socialLinks.map((item) => {
            const Icon = item.icon;
            return (
              <a
                key={item.label}
                href={item.href}
                target={item.external ? '_blank' : undefined}
                rel={item.external ? 'noopener noreferrer' : undefined}
                aria-label={item.label}
                title={item.label}
                className="w-[46px] h-[46px] rounded-full flex items-center justify-center transition-all duration-300 hover:-translate-y-1"
                style={{
                  backgroundColor: 'rgba(255, 255, 255, 0.1)',
                  color: '#FFFBF5',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = 'var(--primary)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.1)';
                }}
              >
                <Icon size={20} />
              </a>
            );
          })}

          <a
            href="#hero"
            aria-label="Retour en haut de la page"
            title="Haut de page"
            className="w-[46px] h-[46px] rounded-full flex items-center justify-center transition-all duration-300 hover:-translate-y-1"
            style={{
              backgroundColor: 'rgba(255, 255, 255, 0.1)',
              color: '#FFFBF5',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = 'var(--primary)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.1)';
            }}
          >
            <ArrowUp size={20} />
          </a>
        </div>

        <p className="text-xs sm:text-sm text-[#8B949E]">
          © {year} {personalInfo.fullName} — {personalInfo.institution}. Tous droits réservés.
        </p>
      </div>
    </footer>
  );
}
