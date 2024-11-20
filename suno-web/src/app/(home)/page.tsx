import Hero from '@/components/home/Hero';
import BrowseCategory from '@/components/home/BrowseCategory';
import CreateDiscover from '@/components/home/CreateDiscover';
import CreateSong from '@/components/home/CreateSong';
import FeatureRadio from '@/components/home/FeatureRadio';
import Footer from '@/components/home/Footer';
import Features from '@/components/home/Features';
import TopPlaylist from '@/components/home/TopPlaylist';
import { Metadata } from 'next/types';
import { HomeWrapper } from '@/components/wrapper';
import { ERankBy } from '@/shared/types';
// import ShareBox from '@/components/widgets/ShareBox';
import Image from 'next/image';
import AdBannerImg from './../../../public/img/music-ads1536x512.jpg';
import AdBannerImg2 from './../../../public/img/musicians-ads.jpg';

export const metadata: Metadata = {
  metadataBase: new URL(String(process.env.NEXT_PUBLIC_API_URL)),
  applicationName: process.env.APP_DISPLAY_NAME,
  title: `${process.env.APP_DISPLAY_NAME} | Home`,
  description: `${process.env.APP_DISPLAY_NAME}, ai music, songs, playlist, radio`,
  keywords: `${process.env.APP_DISPLAY_NAME}, ai music, songs, playlist, radio`,
  openGraph: {
    title: `${process.env.APP_DISPLAY_NAME} | Home`,
    description: `${process.env.APP_DISPLAY_NAME}, ai music, songs, playlist, radio`,
    images: '/img/logo.png',
  },
  twitter: {
    title: `${process.env.APP_DISPLAY_NAME} | Home`,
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

export default function Home() {
  return (
    <>
      <HomeWrapper className="z-30">
        <Image
          src={Math.random() * 2 > 1 ? AdBannerImg2 : AdBannerImg}
          alt="Ads Banner"
          className="h-48 w-full"
        />
        <Hero />
        <Features
          variant={ERankBy.MOST_RECENT}
          title="Music Featured"
          className="xs:mt-16 sm:mt-16 md:mt-24 lg:mt-24 xl:mt-36 2xl:mt-48"
        />
        <Features
          variant={ERankBy.TRENDING_NOW}
          title="Trending Now"
          colorIndex={3}
          className="mt-14"
        />
        <BrowseCategory />
        <TopPlaylist />
        <FeatureRadio />
        <CreateSong />
        <CreateDiscover />
        {/* <ShareBox url="/" /> */}
      </HomeWrapper>
      <Footer />
    </>
  );
}
