'use client';

import React, { useEffect, useState } from 'react';
import { ScrollWrapper } from '@/components/wrapper';
import SongCard from '@/components/song/songs';
import { useGetGenerateSongsMutation, useGetUserSongsQuery } from '@/store';
import { IApiResponse, ISong } from '@/shared/types';
import SkeletonLoader from '@/components/common/SkeletonLoading';

const SongsPage = (): React.ReactElement => {
  const [getGenerateSong, getGenerateSongResult] =
    useGetGenerateSongsMutation();
  const { data, isLoading } = useGetUserSongsQuery({
    recent: true,
    per_page: 10,
  });

  const getSongsData = (
    songData: IApiResponse | any,
    isComplete: boolean,
  ): ISong[] => {
    let songs: ISong[] = [];
    const songIds: string[] = [];

    if (
      songData?.data &&
      Array.isArray(songData?.data) &&
      songData?.data?.length
    ) {
      songs = [...songData?.data];
      songs = songs.filter((song: any) => {
        if (isComplete && song?.status === 'complete') {
          return song;
        }
        if (!isComplete && song?.status !== 'complete') {
          songIds.push(song?.id);
          return song;
        }
      });
    }

    if (
      !isComplete &&
      songIds.length &&
      !getGenerateSongResult?.isLoading &&
      !getGenerateSongResult?.isError
    ) {
      getGenerateSong(songIds.join(',') as string);
    }

    return songs;
  };

  const [isClient, setIsClient] = useState(false);
  useEffect(() => {
    setIsClient(true);
  }, []);

  return (
    <>
      <ScrollWrapper variant="create">
        {isClient &&
          getSongsData(data, false).map((song: ISong) => (
            <SongCard
              key={song?.id}
              variant="create"
              data={song}
              isLoading={true}
            />
          ))}

        <h3 className="text-lg">Recent Created Songs</h3>
        {isClient && isLoading && <SkeletonLoader variant="song" />}
        {isClient &&
          getSongsData(data, true).map((song: ISong) => (
            <SongCard
              key={song?.id}
              variant="create"
              data={song}
              link="/songs"
              isOption={true}
            />
          ))}
      </ScrollWrapper>
    </>
  );
};

export default SongsPage;
