import { HomeWrapper } from '@/components/wrapper';
import SearchSong from './song';
import { Metadata } from 'next/types';
// import ShareBox from '@/components/widgets/ShareBox';

export const metadata: Metadata = {
  metadataBase: new URL(String(process.env.NEXT_PUBLIC_API_URL)),
  applicationName: process.env.APP_DISPLAY_NAME,
  title: `${process.env.APP_DISPLAY_NAME} | Songs`,
  description: `${process.env.APP_DISPLAY_NAME}, ai music, songs, playlist, radio`,
  keywords: `${process.env.APP_DISPLAY_NAME}, ai music, songs, playlist, radio`,
  openGraph: {
    title: `${process.env.APP_DISPLAY_NAME} | Songs`,
    description: `${process.env.APP_DISPLAY_NAME}, ai music, songs, playlist, radio`,
    images: '/img/logo.png',
  },
  twitter: {
    title: `${process.env.APP_DISPLAY_NAME} | Songs`,
    description: `${process.env.APP_DISPLAY_NAME}, ai music, songs, playlist, radio`,
    images: [process.env.NEXT_PUBLIC_API_URL + '/img/logo.png'],
  },
  robots: {
    index: false,
    follow: true,
    googleBot: {
      index: true,
      follow: false,
    },
  },
};

const SongPage = () => {
  return (
    <>
      <HomeWrapper className="mt-[100px] pb-[30px] xs:h-[calc(100vh-100px)] sm:h-[calc(100vh-100px)] md:h-[calc(100vh-100px)]">
        <SearchSong />
        {/* <ShareBox url="/song" /> */}
      </HomeWrapper>
    </>
  );
};

export default SongPage;
