import type { Metadata } from 'next';
import '@/styles/globals.css';

export const metadata: Metadata = {
  title: 'KarlX AI — AI yang Benar-Benar Memahami Kamu',
  description: 'KarlX AI hadir untuk bantu kamu coding, nulis, analisis data, dan banyak lagi.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body className="font-sans antialiased bg-black text-white">
        {children}
      </body>
    </html>
  );
}
