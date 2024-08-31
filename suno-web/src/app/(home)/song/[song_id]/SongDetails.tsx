'use client';

import { DetailsBanner } from '@/components/song';
import { MainContainerWrapper } from '@/components/wrapper';
import SongCard from '@/components/song';
import {
  addTracks,
  contextSongs,
  currentTrackSelector,
  useAppDispatch,
  useGetSongQuery,
  useGetSongsQuery,
} from '@/store';
import { useSelector } from 'react-redux';
import { ISong } from '@/shared/types';
import { useEffect } from 'react';
import SkeletonLoading from '@/components/common/SkeletonLoading';

interface ISongDetailsProps {
  params: {
    song_id: string;
    source: boolean | string;
    title: string;
  };
}

const SongDetails: React.FC<ISongDetailsProps> = ({ params }) => {
  const dispatch = useAppDispatch();
  const currentTrack = useSelector(currentTrackSelector);
  const songId = params.song_id;
  const source = params.source;
  const title = params.title;
  const { data, isLoading } = useGetSongQuery({
    songId,
    source,
    title,
    redirectTo: '/song',
  });
  const { data: songs, isLoading: songLoading } = useGetSongsQuery({
    search: data?.title ?? title,
    source: true,
  });

  useEffect(() => {
    let tracks: ISong[] = [];
    if (Array.isArray(songs?.data) && songs?.data?.length) {
      tracks = songs.data;
    }

    if (data) {
      tracks = [data, ...tracks];
    }

    if (tracks.length) {
      dispatch(addTracks(tracks));
    }
    dispatch(contextSongs(tracks));
  }, [data, songs]);

  return (
    <>
      <MainContainerWrapper
        className="sm:min-h-auto bg-[#F5F5F5] md:min-w-[100%]"
        withBanner
      >
        {isLoading ? (
          <div className="flex w-full justify-start px-8 pt-4 xs:mt-2 xs:flex-col xs:px-4 sm:mt-2 sm:flex-col sm:px-4 md:m-auto md:w-[80%] 4xl:w-[60%]">
            <SkeletonLoading />
          </div>
        ) : (
          <>
            <DetailsBanner data={data} />

            <div className="flex w-full justify-start bg-white px-8 pt-4 xs:mt-2 xs:flex-col xs:px-4 sm:mt-2 sm:flex-col sm:px-4 md:m-auto md:w-[80%] 4xl:w-[60%]">
              <section className="w-2/5 xs:min-h-[50vh] xs:w-full sm:min-h-[50vh] sm:w-full xl:min-h-[100%] xl:w-2/5">
                <h2 className="mb-3 text-3xl md:text-xl xl:text-3xl">
                  Song Lyrics
                </h2>

                <div
                  className="scroll-vertical overflow-y-auto"
                  style={{
                    maxHeight: `calc(100vh - 90px - 250px - ${currentTrack ? '170px' : '90px'})`,
                  }}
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
                  style={{
                    maxHeight: `calc(100vh - 90px - 260px - ${currentTrack ? '160px' : '90px'})`,
                  }}
                >
                  {songLoading ? (
                    <SkeletonLoading variant="song" />
                  ) : (
                    (songs?.data || []).map((song, index) => (
                      <SongCard
                        variant="song"
                        key={index}
                        data={song}
                        link="/song"
                      />
                    ))
                  )}
                </div>
              </section>
            </div>
          </>
        )}
      </MainContainerWrapper>
    </>
  );
};

export default SongDetails;
