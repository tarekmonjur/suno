import type { Metadata } from 'next';
import Navbar from '@/components/Home/Navbar';
import '@/app/globals.css';
import { FirebaseClient } from '@/lib/firebase/firebaseClient';
export const metadata: Metadata = {
  title: `${process.env.APP_DISPLAY_NAME} | home`,
  description: `${process.env.APP_DISPLAY_NAME}, home page`,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  console.log(FirebaseClient.auth.currentUser);
  return (
      <>
      <Navbar/>
      {children}
      </>

  );
}
