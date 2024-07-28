import SideBar from '@/components/common/SideBar';
import Footer from '@/components/common/BottomMusicPlayer';
import DetailsBanner from '@/components/widgets/DetailsBanner';
import {
  // ScrollContainerDiv,
  MainContainerContentsDiv,
  MainContainerDiv,
} from '@/components/common/wrappers';
import MusicSection from '@/components/common/MusicSection';

const SongDetails = () => {
  return (
    <>
      <MainContainerDiv>
        <SideBar />

        <MainContainerContentsDiv variant="with-banner">
          <DetailsBanner />
          {/* content */}
          <div className="ml-[2rem] xs:ml-[0.5rem] sm:ml-[0.5rem] md:ml-[0.5rem] xl:ml-[2rem] w-[95%] md:w-[98%] xl:w-[96%] flex xs:flex-col sm:flex-col justify-start mt-5 xs:mt-2 sm:mt-2 md:mt-1 xl:mt-5">
            <section
              className="w-2/4 scroll-vertical overflow-y-auto xs:w-full xs:min-h-[50vh] sm:min-h-[50vh] sm:w-full xl:w-2/4 xl:min-h-[100%]"
              style={{ maxHeight: `calc(100vh - 90px - 260px - 100px)` }}
            >
              <h2 className="text-3xl mb-5 md:text-xl xl:text-3xl">Song Lyrics</h2>

              <div>
                <p className="text-lg xs:text-sm md:text-sm xl:text-lg">
                  [Intro] <br />
                  (Instrumental) <br />
                  <br />
                  [Verse]
                  <br />
                  Riding hard, the road stretches wide,
                  <br />
                  Leather jackets, our freedom's pride.
                  <br />
                  Thunder roars from our bikes in the night,
                  <br />
                  D-RUSH's call, in the moonlight's sight.
                  <br />
                  <br />
                  [Chorus]
                  <br />
                  We're the kings of the highway, riding with no end,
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
                  Our engines' symphony, a fiery spark.Across the desert, <br />
                  beneath the stars,Chasing dreams, near and far.
                  <br />
                  <br />
                  [Chorus]
                  <br />
                  We're the kings of the highway, riding with no end,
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

            <section className="w-2/4 xs:w-full sm:w-full xl:w-2/4 ml-4 md:ml-2 xs:ml-1 xs:mt-6 sm:ml-1 sm:mt-6">
              <div className="flex gap-5 md:gap-3 xl:gap-5 mb-1">
                <button className="blue-gredient-bg text-white rounded xs:px-2 sm:px-3 xs:text-sm sm:text-sm md:text-xs text-lg xs:py-2 sm:py-2 md:px-2 md:py-2 xl:text-lg">
                  More From Author
                </button>
                <button className="bg-slate-300 rounded xs:px-2 sm:px-3 xs:text-sm sm:text-base md:text-xs text-lg xs:py-2 sm:py-2 md:px-2 md:py-2 xl:text-lg">
                  Similar
                </button>
                <button className="bg-slate-300 rounded xs:px-2 sm:px-3 xs:text-sm sm:text-base md:text-xs text-lg xs:py-2 sm:py-2 md:px-2 md:py-2 xl:text-lg">
                  Trending
                </button>
              </div>

              <div
                className="scroll-vertical overflow-y-auto xs:min-h-[100vh] sm:min-h-[100vh] md:min-h-[100%]"
                style={{ maxHeight: `calc(100vh - 90px - 260px - 130px)` }}
              >
                <MusicSection variant="popular" />
                <MusicSection variant="popular" />
                <MusicSection variant="popular" />
                <MusicSection variant="popular" />
                <MusicSection variant="popular" />
                <MusicSection variant="popular" />
                <MusicSection variant="popular" />
              </div>
            </section>
          </div>
        </MainContainerContentsDiv>
        <Footer />
      </MainContainerDiv>
    </>
  );
};

export default SongDetails;
