import type { Metadata } from 'next';
import Navbar from '@/components/Home/Navbar';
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
      <div className='flex justify-center gap-2 bg-[#F5F5F5]'>
      <Navbar/>
      {children}
      </div>
      
      </>

  );
}
