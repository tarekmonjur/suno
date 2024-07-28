import type { Metadata } from 'next';
import DefaultNavbar from '@/components/common/nav/DefaultNavbar';
import Footer from '@/components/home/Footer';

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
      <DefaultNavbar />
      <div className="w-full h-full mt-10 flex items-center justify-center gap-2 bg-[#F5F5F5]">
        <div className="xs:ml-3 xs:mr-3 h-full xs:w-[380px] sm:w-[480px] md:w-[768px] lg:w-[80%] xl:w-[80%] 2xl:w-[1440px] flex flex-col pb-20 z-30 mt-[90px]">
          {children}
        </div>
      </div>
      <Footer />
    </>
  );
}
