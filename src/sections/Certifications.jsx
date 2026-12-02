import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Award, Calendar, ExternalLink, Eye, X, Download } from 'lucide-react';
import SectionTitle from '../components/SectionTitle';
import { certifications } from '../data/certifications';

export default function Certifications() {
  const [selectedCert, setSelectedCert] = useState(null);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedCert(null);
    };
    if (selectedCert) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [selectedCert]);

  return (
    <section id="certifications" className="py-20 sm:py-28">
      <div className="site-container">
        <SectionTitle
          tag="APPRENTISSAGE CONTINU"
          title="Certifications"
          subtitle="Certification obtenue dans le domaine du Machine Learning."
        />

        <div className="max-w-md mx-auto">
          {certifications.map((cert, index) => (
            <motion.article
              key={cert.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="rounded-[22px] p-8 text-white shadow-xl flex flex-col items-center text-center transition-transform duration-300 hover:-translate-y-1.5"
              style={{
                background: 'var(--cert-bg)',
                border: '1px solid rgba(255, 255, 255, 0.14)',
              }}
            >
              {/* Vendor Logo / Wordmark matching d3zy.me cert tiles */}
              <div className="mb-5 flex flex-col items-center gap-2">
                <div className="w-14 h-14 rounded-2xl bg-white/15 flex items-center justify-center backdrop-blur-xs">
                  <Award size={28} className="text-white" />
                </div>
                <span className="font-accent text-xl font-bold tracking-wider lowercase text-[#20BEFF]">
                  {cert.issuer}
                </span>
              </div>

              <h3 className="font-body font-semibold text-lg sm:text-xl leading-snug text-white mb-3">
                {cert.title}
              </h3>

              <div className="inline-flex items-center gap-2 text-xs sm:text-sm text-white/85 mb-6 font-accent">
                <Calendar size={15} />
                <span>{cert.date}</span>
              </div>

              {cert.certificateImage ? (
                <button
                  type="button"
                  onClick={() => setSelectedCert(cert)}
                  className="btn-primary-pill !py-2.5 !px-6 text-sm cursor-pointer"
                >
                  <Eye size={16} />
                  <span>Voir la certification</span>
                </button>
              ) : cert.credentialUrl ? (
                <a
                  href={cert.credentialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary-pill !py-2.5 !px-6 text-sm"
                >
                  <span>Voir la certification</span>
                  <ExternalLink size={15} />
                </a>
              ) : null}
            </motion.article>
          ))}
        </div>
      </div>

      {/* Certificate Lightbox Modal */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedCert(null)}
            className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-label={`Certificat ${selectedCert.title}`}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full rounded-2xl overflow-hidden border shadow-2xl"
              style={{
                backgroundColor: 'var(--surface)',
                borderColor: 'var(--border-color)',
              }}
            >
              <div
                className="flex items-center justify-between px-5 py-4 border-b"
                style={{ borderColor: 'var(--border-color)' }}
              >
                <div>
                  <h4
                    className="font-display font-bold text-lg"
                    style={{ color: 'var(--dark)' }}
                  >
                    {selectedCert.title}
                  </h4>
                  <p className="text-xs font-accent" style={{ color: 'var(--primary)' }}>
                    {selectedCert.issuer} · {selectedCert.date}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <a
                    href={selectedCert.certificateImage}
                    download="Certificat_Kaggle_Intro_ML_Amadou_Kadri_Issoufou.png"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-accent font-medium border transition-colors"
                    style={{
                      borderColor: 'var(--border-color)',
                      color: 'var(--dark)',
                    }}
                  >
                    <Download size={14} />
                    <span>Télécharger</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => setSelectedCert(null)}
                    aria-label="Fermer l'aperçu du certificat"
                    className="w-9 h-9 rounded-full flex items-center justify-center border transition-colors cursor-pointer"
                    style={{
                      borderColor: 'var(--border-color)',
                      color: 'var(--dark)',
                    }}
                  >
                    <X size={18} />
                  </button>
                </div>
              </div>

              <div className="p-3 sm:p-5 bg-white flex justify-center">
                <img
                  src={selectedCert.certificateImage}
                  alt={`Certificat ${selectedCert.issuer} — ${selectedCert.title} délivré à Amadou Kadri Issoufou`}
                  className="max-h-[75vh] w-auto object-contain rounded-lg"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
