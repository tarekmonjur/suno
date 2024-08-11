import Hero from '@/components/home/Hero';
import BrowsCat from '@/components/home/BrowseCat';
import CreateDiscover from '@/components/home/CreateDiscover';
import CreateSong from '@/components/home/CreateSong';
import FeatureRadio from '@/components/home/FeatureRadio';
import Footer from '@/components/home/Footer';
import Features from '@/components/home/Features';
import TopPlaylist from '@/components/home/TopPlaylist';
import TrendingNow from '@/components/home/TrendingNow';
import { Metadata } from 'next/types';
import { HomeWrapper } from '@/components/wrapper';

export const metadata: Metadata = {
  title: `${process.env.APP_DISPLAY_NAME} | home`,
  description: `${process.env.APP_DISPLAY_NAME}, ai music, songs, playlist, radio`,
};

export default function Home() {
  return (
    <>
      <HomeWrapper className="z-30">
        <Hero />
        <Features />
        <TrendingNow />
        <BrowsCat />
        <TopPlaylist />
        <FeatureRadio />
        <CreateSong />
        <CreateDiscover />
      </HomeWrapper>
      <Footer />
    </>
  );
}
