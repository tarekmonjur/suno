'use client';

import React, { useEffect, useState } from 'react';
import PlaylistDetailsBanner from '@/components/playlists/PlaylistDetailsBanner';
import { MainContainerWrapper } from '@/components/wrapper';
import SongCard from '@/components/song/songs';
import { useGetPlaylistDetailsQuery } from '@/store';
import SkeletonLoading from '@/components/common/SkeletonLoading';
import EmptyPlace from '@/components/playlists/EmptyPlace';

interface IPlaylistDetailsProps {
  params: {
    id: string;
    source: boolean | string;
  };
}

const PlaylistDetails: React.FC<IPlaylistDetailsProps> = ({ params }) => {
  const { id: playlistId, source } = params;
  const { data: playlistDetails, isLoading } =
    useGetPlaylistDetailsQuery(playlistId);
  const [playlistDetailsData, setPlaylistDetailsData] = useState<any>({});

  const [isClient, setIsClient] = useState(false);
  useEffect(() => {
    setIsClient(true);
  }, []);

  // #region Fetch Data to State..
  useEffect(() => {
    if (playlistDetails) {
      setPlaylistDetailsData({
        ...playlistDetails,
      });
    }
  }, [playlistDetails]);

  return (
    <>
      {isClient && !isLoading ? (
        <MainContainerWrapper className="md:min-w-[100%]" withBanner>
          <PlaylistDetailsBanner data={playlistDetailsData} />
          {playlistDetails?.songs && playlistDetails?.songs.length ? (
            <div
              className="xl:scroll-vertical xs:overflow-y-hidden xl:overflow-y-auto"
              style={{ maxHeight: 'calc(100vh - 90px - 260px - 90px)' }}
            >
              <div className="xs:ml-0 xs:w-[100%] xs:px-1 sm:ml-0 sm:w-[100%] sm:px-1 md:ml-[1rem] xl:ml-[2rem] xl:w-[95%]">
                {!isLoading ? (
                  playlistDetails?.songs?.map((song, index) => (
                    <SongCard key={index} variant="playlist" data={song} />
                  ))
                ) : (
                  <SkeletonLoading variant="song" />
                )}
              </div>
            </div>
          ) : (
            <EmptyPlace playlistId={playlistId} />
          )}
        </MainContainerWrapper>
      ) : (
        <MainContainerWrapper className="md:min-w-[100%]" withBanner>
          <SkeletonLoading />
        </MainContainerWrapper>
      )}
    </>
  );
};

export default PlaylistDetails;
