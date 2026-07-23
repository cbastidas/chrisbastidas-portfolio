import './globals.css';
import Nav from '../components/Nav';
import Footer from '../components/Footer';

export const metadata = {
  title: 'Christian Bastidas — Full-Stack Developer & AI Systems Architect',
  description:
    'I am a full-stack developer specialized in Next.js, applied AI integrations, and high-performance web applications.',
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
        <Nav />
        {children}
        <Footer />
      </body>
    </html>
  );
}
