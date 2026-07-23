'use client';

import { createContext, useContext, useState } from 'react';
import ContactModal from './ContactModal';

const ContactContext = createContext(null);

export function ContactProvider({ children }) {
  const [open, setOpen] = useState(false);

  return (
    <ContactContext.Provider
      value={{ openModal: () => setOpen(true), closeModal: () => setOpen(false) }}
    >
      {children}
      {open && <ContactModal onClose={() => setOpen(false)} />}
    </ContactContext.Provider>
  );
}

export function useContact() {
  const ctx = useContext(ContactContext);
  if (!ctx) {
    throw new Error('useContact must be used inside a ContactProvider');
  }
  return ctx;
}
