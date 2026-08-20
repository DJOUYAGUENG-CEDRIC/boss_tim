import './globals.css';

export const metadata = {
  title: 'Boss Tim',
  description: 'Assistant Apple of Fortune — Code promo TMF44',
  icons: {
    icon: '/apple.png',
  },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  viewportFit: 'cover',
  interactiveWidget: 'resizes-content',
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
