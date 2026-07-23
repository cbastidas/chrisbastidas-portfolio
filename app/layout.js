import './globals.css';
import Nav from '../components/Nav';
import Footer from '../components/Footer';
import { ContactProvider } from '../components/ContactContext';

export const metadata = {
  title:
    'Christian Bastidas — Full-Stack Developer, AI Automations Engineer & Marketing Product Specialist',
  description:
    'I build the platforms, integrations, and automations behind affiliate networks and marketing operations — full-stack development, AI-driven automation, and product thinking for growth teams.',
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Sora:wght@600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <div className="glow1"></div>
        <div className="glow2"></div>
        <ContactProvider>
          <Nav />
          {children}
          <Footer />
        </ContactProvider>
      </body>
    </html>
  );
}
