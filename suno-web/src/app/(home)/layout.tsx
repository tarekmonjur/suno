import type { Metadata } from 'next';
import MainNavbar from '@/components/common/nav/MainNavbar';
import '@/app/globals.css';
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
    <>
      <MainNavbar />
      {children}
    </>
  );
}
