import type { Metadata } from 'next';
import { Nav } from '@/components';

export const metadata: Metadata = {
  title: `${process.env.APP_DISPLAY_NAME} | home`,
  description: `${process.env.APP_DISPLAY_NAME}, home page`,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="bg-white">
      <Nav />
      {children}
    </div>
  );
}
