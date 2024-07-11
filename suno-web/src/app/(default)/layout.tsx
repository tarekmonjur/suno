import type { Metadata } from 'next';
import { Nav } from '@/components';

export const metadata: Metadata = {
  title: `${process.env.APP_DISPLAY_NAME}`,
  description: `${process.env.APP_DISPLAY_NAME}`,
};

export default function DefaultLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <Nav />
      {children}
    </>
  );
}
