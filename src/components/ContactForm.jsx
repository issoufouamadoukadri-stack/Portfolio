import { useState } from 'react';
import emailjs from '@emailjs/browser';
import { Send, Loader2, CheckCircle2, AlertCircle, Mail } from 'lucide-react';
import { personalInfo } from '../data/personalInfo';

const initialForm = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export default function ContactForm() {
  const [formData, setFormData] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | loading | success | error
  const [feedbackMessage, setFeedbackMessage] = useState('');

  const validate = () => {
    const nextErrors = {};
    if (!formData.name.trim() || formData.name.trim().length < 2) {
      nextErrors.name = 'Veuillez saisir votre nom (au moins 2 caractères).';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim() || !emailRegex.test(formData.email.trim())) {
      nextErrors.email = 'Veuillez saisir une adresse email valide.';
    }
    if (!formData.subject.trim() || formData.subject.trim().length < 3) {
      nextErrors.subject = 'Veuillez indiquer un sujet (au moins 3 caractères).';
    }
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      nextErrors.message =
        'Veuillez rédiger un message (au moins 10 caractères).';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    if (status === 'success' || status === 'error') {
      setStatus('idle');
      setFeedbackMessage('');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    const isConfigured =
      serviceId &&
      templateId &&
      publicKey &&
      !serviceId.startsWith('your_') &&
      !templateId.startsWith('your_') &&
      !publicKey.startsWith('your_');

    if (!isConfigured) {
      setStatus('error');
      setFeedbackMessage(
        "Le service d'envoi EmailJS n'est pas encore configuré dans les variables d'environnement (.env). Vous pouvez m'écrire directement par email ci-dessous."
      );
      return;
    }

    setStatus('loading');
    setFeedbackMessage('');

    try {
      await emailjs.send(
        serviceId,
        templateId,
        {
          from_name: formData.name.trim(),
          from_email: formData.email.trim(),
          reply_to: formData.email.trim(),
          subject: formData.subject.trim(),
          message: formData.message.trim(),
          to_name: personalInfo.fullName,
        },
        { publicKey }
      );

      setStatus('success');
      setFeedbackMessage(
        'Votre message a bien été envoyé ! Je vous répondrai dans les plus brefs délais.'
      );
      setFormData(initialForm);
      setErrors({});
    } catch {
      setStatus('error');
      setFeedbackMessage(
        "Une erreur est survenue lors de l'envoi du message. Veuillez réessayer ou utiliser mon adresse email directe."
      );
    }
  };

  const inputStyle = (hasError) => ({
    backgroundColor: 'var(--input-bg)',
    border: `1.5px solid ${hasError ? '#EF4444' : 'var(--border-color)'}`,
    color: 'var(--dark)',
    borderRadius: '13px',
  });

  return (
    <div className="editorial-card p-6 sm:p-8 flex flex-col justify-center">
      <h3
        className="font-display font-bold text-2xl mb-2"
        style={{ color: 'var(--dark)' }}
      >
        Envoyer un message
      </h3>
      <p className="text-sm mb-6" style={{ color: 'var(--gray)' }}>
        Remplissez le formulaire ci-dessous pour me contacter directement.
      </p>

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <div>
          <label
            htmlFor="contact-name"
            className="block text-sm font-medium mb-1.5"
            style={{ color: 'var(--dark)' }}
          >
            Nom complet
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            value={formData.name}
            onChange={handleChange}
            placeholder="Votre nom"
            aria-invalid={Boolean(errors.name)}
            className="w-full px-4 py-3 text-sm transition-colors focus:outline-none"
            style={inputStyle(errors.name)}
            onFocus={(e) => {
              e.target.style.borderColor = 'var(--primary)';
              e.target.style.backgroundColor = 'var(--input-focus-bg)';
            }}
            onBlur={(e) => {
              e.target.style.borderColor = errors.name
                ? '#EF4444'
                : 'var(--border-color)';
              e.target.style.backgroundColor = 'var(--input-bg)';
            }}
          />
          {errors.name && (
            <p className="mt-1 text-xs text-red-400">{errors.name}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="block text-sm font-medium mb-1.5"
            style={{ color: 'var(--dark)' }}
          >
            Adresse email
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="nom@exemple.com"
            aria-invalid={Boolean(errors.email)}
            className="w-full px-4 py-3 text-sm transition-colors focus:outline-none"
            style={inputStyle(errors.email)}
            onFocus={(e) => {
              e.target.style.borderColor = 'var(--primary)';
              e.target.style.backgroundColor = 'var(--input-focus-bg)';
            }}
            onBlur={(e) => {
              e.target.style.borderColor = errors.email
                ? '#EF4444'
                : 'var(--border-color)';
              e.target.style.backgroundColor = 'var(--input-bg)';
            }}
          />
          {errors.email && (
            <p className="mt-1 text-xs text-red-400">{errors.email}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-subject"
            className="block text-sm font-medium mb-1.5"
            style={{ color: 'var(--dark)' }}
          >
            Sujet
          </label>
          <input
            id="contact-subject"
            name="subject"
            type="text"
            value={formData.subject}
            onChange={handleChange}
            placeholder="Objet de votre message"
            aria-invalid={Boolean(errors.subject)}
            className="w-full px-4 py-3 text-sm transition-colors focus:outline-none"
            style={inputStyle(errors.subject)}
            onFocus={(e) => {
              e.target.style.borderColor = 'var(--primary)';
              e.target.style.backgroundColor = 'var(--input-focus-bg)';
            }}
            onBlur={(e) => {
              e.target.style.borderColor = errors.subject
                ? '#EF4444'
                : 'var(--border-color)';
              e.target.style.backgroundColor = 'var(--input-bg)';
            }}
          />
          {errors.subject && (
            <p className="mt-1 text-xs text-red-400">{errors.subject}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-message"
            className="block text-sm font-medium mb-1.5"
            style={{ color: 'var(--dark)' }}
          >
            Message
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={5}
            value={formData.message}
            onChange={handleChange}
            placeholder="Décrivez votre besoin, projet ou opportunité..."
            aria-invalid={Boolean(errors.message)}
            className="w-full px-4 py-3 text-sm transition-colors focus:outline-none resize-y"
            style={inputStyle(errors.message)}
            onFocus={(e) => {
              e.target.style.borderColor = 'var(--primary)';
              e.target.style.backgroundColor = 'var(--input-focus-bg)';
            }}
            onBlur={(e) => {
              e.target.style.borderColor = errors.message
                ? '#EF4444'
                : 'var(--border-color)';
              e.target.style.backgroundColor = 'var(--input-bg)';
            }}
          />
          {errors.message && (
            <p className="mt-1 text-xs text-red-400">{errors.message}</p>
          )}
        </div>

        {status === 'success' && (
          <div
            role="status"
            className="p-3.5 rounded-xl flex items-start gap-2.5 text-sm border"
            style={{
              backgroundColor: 'rgba(57, 217, 138, 0.12)',
              borderColor: 'var(--success)',
              color: 'var(--success)',
            }}
          >
            <CheckCircle2 size={18} className="shrink-0 mt-0.5" />
            <span>{feedbackMessage}</span>
          </div>
        )}

        {status === 'error' && (
          <div
            role="alert"
            className="p-3.5 rounded-xl flex flex-col gap-2 text-sm border"
            style={{
              backgroundColor: 'rgba(239, 68, 68, 0.12)',
              borderColor: '#EF4444',
              color: '#FCA5A5',
            }}
          >
            <div className="flex items-start gap-2.5">
              <AlertCircle size={18} className="shrink-0 mt-0.5 text-red-400" />
              <span>{feedbackMessage}</span>
            </div>
            <a
              href={`mailto:${personalInfo.email}?subject=${encodeURIComponent(
                formData.subject || 'Contact Portfolio'
              )}&body=${encodeURIComponent(formData.message || '')}`}
              className="inline-flex items-center gap-1.5 text-xs font-semibold underline self-start ml-7"
              style={{ color: 'var(--primary)' }}
            >
              <Mail size={14} />
              Ouvrir dans mon client mail ({personalInfo.email})
            </a>
          </div>
        )}

        <button
          type="submit"
          disabled={status === 'loading'}
          className="btn-primary-pill w-full cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed mt-2"
        >
          {status === 'loading' ? (
            <>
              <Loader2 size={18} className="animate-spin" />
              <span>Envoi en cours...</span>
            </>
          ) : (
            <>
              <Send size={18} />
              <span>Envoyer le message</span>
            </>
          )}
        </button>
      </form>
    </div>
  );
}
