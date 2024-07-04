import type { Metadata } from 'next';
import './../globals.css';

export const metadata: Metadata = {
  title: `${process.env.APP_DISPLAY_NAME} | Auth`,
  description: `${process.env.APP_DISPLAY_NAME} auth, singin and signup`,
};

export default function AuthLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <div className="bg-slate-500">{children}</div>;
}
