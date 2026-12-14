import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'SAFETYMALL — Аюулгүй байдалд хөрөнгө оруулах нь үргэлж зөв шийдэл',
  description: 'SAFETYMALL хөдөлмөр хамгааллын хэрэгсэл, ажлын хувцасны онлайн дэлгүүр',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="mn">
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
