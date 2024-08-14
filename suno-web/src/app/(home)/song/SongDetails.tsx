'use client';
import { LibrarySideBar } from '@/components/common/sidebar';
import BottomMusicPlayer from '@/components/common/BottomMusicPlayer';
import DetailsBanner from '@/components/playlists/DetailsBanner';
import { MainWrapper, MainContainerWrapper } from '@/components/wrapper';
import SongCard from '@/components/song';

const SongDetails = () => {
  return (
    <>
      <MainWrapper>
        <LibrarySideBar />

        <MainContainerWrapper withBanner>
          {/* <DetailsBanner /> */}
          {/* content */}
          <div className="ml-[2rem] mt-5 flex w-[95%] justify-start xs:ml-[0.5rem] xs:mt-2 xs:flex-col sm:ml-[0.5rem] sm:mt-2 sm:flex-col md:ml-[0.5rem] md:mt-1 md:w-[98%] xl:ml-[2rem] xl:mt-5 xl:w-[96%]">
            <section
              className="scroll-vertical w-2/5 overflow-y-auto xs:min-h-[50vh] xs:w-full sm:min-h-[50vh] sm:w-full xl:min-h-[100%] xl:w-2/5"
              style={{ maxHeight: `calc(100vh - 90px - 260px - 100px)` }}
            >
              <h2 className="mb-5 text-3xl md:text-xl xl:text-3xl">
                Song Lyrics
              </h2>

              <div>
                <p className="text-lg xs:text-sm md:text-sm xl:text-lg">
                  [Intro] <br />
                  (Instrumental) <br />
                  <br />
                  [Verse]
                  <br />
                  Riding hard, the road stretches wide,
                  <br />
                  Leather jackets, our freedoms pride.
                  <br />
                  Thunder roars from our bikes in the night,
                  <br />
                  D-RUSHs call, in the moonlights sight.
                  <br />
                  <br />
                  [Chorus]
                  <br />
                  Were the kings of the highway, riding with no end,
                  <br />
                  Brothers in arms, on our Harleys, we depend.
                  <br />
                  Feel the rush, the wind whispers our name,
                  <br />
                  With D-RUSH we ride, in the fast lane.
                  <br />
                  <br />
                  [Inter]
                  <br />
                  [Verse]
                  <br />
                  Headlights cutting through the dark,
                  <br />
                  Our engines symphony, a fiery spark.Across the desert, <br />
                  beneath the stars,Chasing dreams, near and far.
                  <br />
                  <br />
                  [Chorus]
                  <br />
                  Were the kings of the highway, riding with no end,
                  <br />
                  Brothers in arms, on our Harleys, we depend.
                  <br />
                  Feel the rush, the wind whispers our name,
                  <br />
                  With D-RUSH we ride, in the fast lane.
                  <br />
                  <br />
                  [Ending]
                  <br />
                  (Instrumental)
                  <br />
                </p>
              </div>
            </section>

            <section className="ml-4 w-3/5 xs:ml-1 xs:mt-6 xs:w-full sm:ml-1 sm:mt-6 sm:w-full md:ml-2 xl:w-3/5">
              <div className="mb-1 flex gap-5 md:gap-3 xl:gap-5">
                <button className="blue-gredient-bg rounded text-lg text-white xs:px-2 xs:py-2 xs:text-sm sm:px-3 sm:py-2 sm:text-sm md:px-2 md:py-2 md:text-xs xl:text-lg">
                  More From Author
                </button>
                <button className="rounded bg-slate-300 text-lg xs:px-2 xs:py-2 xs:text-sm sm:px-3 sm:py-2 sm:text-base md:px-2 md:py-2 md:text-xs xl:text-lg">
                  Similar
                </button>
                <button className="rounded bg-slate-300 text-lg xs:px-2 xs:py-2 xs:text-sm sm:px-3 sm:py-2 sm:text-base md:px-2 md:py-2 md:text-xs xl:text-lg">
                  Trending
                </button>
              </div>

              <div
                className="scroll-vertical gap-2 overflow-y-auto xs:min-h-[100vh] sm:min-h-[100vh] md:min-h-[100vh] lg:min-h-[auto]"
                style={{ maxHeight: `calc(100vh - 90px - 260px - 160px)` }}
              >
                <SongCard variant="song" />
                <SongCard variant="song" />
                <SongCard variant="song" />
                <SongCard variant="song" />
                <SongCard variant="song" />
                <SongCard variant="song" />
                <SongCard variant="song" />
              </div>
            </section>
          </div>
        </MainContainerWrapper>
      </MainWrapper>
      <BottomMusicPlayer />
    </>
  );
};

export default SongDetails;
