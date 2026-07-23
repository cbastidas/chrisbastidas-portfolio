'use client';

import { useContact } from './ContactContext';

export default function ContactButton({ className, children }) {
  const { openModal } = useContact();
  return (
    <button type="button" className={className} onClick={openModal}>
      {children}
    </button>
  );
}
