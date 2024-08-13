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
import { MusicPlayer } from '@/components/player';
import { ERankBy } from '@/shared/types';

export const metadata: Metadata = {
  title: `${process.env.APP_DISPLAY_NAME} | home`,
  description: `${process.env.APP_DISPLAY_NAME}, ai music, songs, playlist, radio`,
};

export default function Home() {
  return (
    <>
      <HomeWrapper className="z-30">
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
      </HomeWrapper>
      <Footer />
      <MusicPlayer className="z-50" />
    </>
  );
}
