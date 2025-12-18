import type { Metadata } from 'next';
import './styles/index.css';
import './styles/globals.css';
import ClientShell from './ClientShell';

export const metadata: Metadata = {
  title: 'Baeku',
  description: 'Poem feed app',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ja">
      <body className="bg-black text-white antialiased">
        <ClientShell>{children}</ClientShell>
      </body>
    </html>
  );
}
