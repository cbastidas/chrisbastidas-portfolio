'use client';

import { useEffect } from 'react';

const options = [
  {
    label: 'WhatsApp',
    value: '+356 7951 0389',
    href: 'https://wa.me/35679510389',
  },
  {
    label: 'LinkedIn',
    value: 'in/chrisbastidas93',
    href: 'https://linkedin.com/in/chrisbastidas93',
  },
  {
    label: 'GitHub',
    value: '@cbastidas',
    href: 'https://github.com/cbastidas',
  },
  {
    label: 'Email',
    value: 'cris931201@gmail.com',
    href: 'mailto:cris931201@gmail.com',
  },
];

export default function ContactModal({ onClose }) {
  useEffect(() => {
    function onKeyDown(e) {
      if (e.key === 'Escape') onClose();
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-head">
          <h3>Let&apos;s talk</h3>
          <button className="modal-close" aria-label="Close" onClick={onClose}>
            ×
          </button>
        </div>
        <p className="modal-sub">Pick how you&apos;d like to reach me.</p>
        <div className="modal-options">
          {options.map((option) => (
            <a
              key={option.label}
              className="modal-option"
              href={option.href}
              target={option.href.startsWith('mailto:') ? undefined : '_blank'}
              rel="noopener noreferrer"
            >
              <span className="modal-option-label">{option.label}</span>
              <span className="modal-option-value">{option.value}</span>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
