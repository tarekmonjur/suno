'use client';

import { SongDetailsBanner } from '@/components/song';
import { MainContainerWrapper } from '@/components/wrapper';
import SkeletonLoading from '@/components/common/SkeletonLoading';
import SongCard from '@/components/song';
import { useGetSongQuery } from '@/store';

interface ISongDetailsProps {
  params: {
    song_id: string;
  };
}

const SongDetails: React.FC<ISongDetailsProps> = ({ params }) => {
  const songId = params.song_id;
  const { data, isLoading } = useGetSongQuery(songId);

  return (
    <MainContainerWrapper withBanner>
      {isLoading ? (
        <SkeletonLoading />
      ) : (
        <>
          <SongDetailsBanner data={data} />

          <div className="ml-[2rem] mt-5 flex w-[95%] justify-start xs:ml-[0.5rem] xs:mt-2 xs:flex-col sm:ml-[0.5rem] sm:mt-2 sm:flex-col md:ml-[0.5rem] md:mt-1 md:w-[98%] xl:ml-[2rem] xl:mt-5 xl:w-[96%]">
            <section className="w-2/5 xs:min-h-[50vh] xs:w-full sm:min-h-[50vh] sm:w-full xl:min-h-[100%] xl:w-2/5">
              <h2 className="mb-3 text-3xl md:text-xl xl:text-3xl">
                Song Lyrics
              </h2>

              <div
                className="scroll-vertical overflow-y-auto"
                style={{ maxHeight: `calc(100vh - 90px - 250px - 50px)` }}
              >
                <p
                  className="text-lg xs:text-sm md:text-sm xl:text-lg"
                  dangerouslySetInnerHTML={{
                    __html: data?.metadata?.prompt.replace(
                      /\n/g,
                      '<br />',
                    ) as string,
                  }}
                ></p>
              </div>
            </section>

            <section className="ml-4 w-3/5 xs:ml-1 xs:mt-6 xs:w-full sm:ml-1 sm:mt-6 sm:w-full md:ml-2 xl:w-3/5">
              <h2 className="mb-3 text-3xl md:text-xl xl:text-3xl">
                Similar Songs
              </h2>

              <div
                className="scroll-vertical gap-2 overflow-y-auto xs:min-h-[100vh] sm:min-h-[100vh] md:min-h-[100vh] lg:min-h-[auto]"
                style={{ maxHeight: `calc(100vh - 90px - 260px - 90px)` }}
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
        </>
      )}
    </MainContainerWrapper>
  );
};

export default SongDetails;
