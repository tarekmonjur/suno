'use client';

import React, { useEffect, useState } from 'react';
import PlaylistDetailsBanner from '@/components/playlists/PlaylistDetailsBanner';
import { MainContainerWrapper } from '@/components/wrapper';
import SongCard from '@/components/song/songs';
import { currentTrackSelector, useGetPlaylistQuery } from '@/store';
import SkeletonLoading from '@/components/common/SkeletonLoading';
import EmptyPlace from '@/components/playlists/EmptyPlace';
import { useSelector } from 'react-redux';

interface IPlaylistDetailsProps {
  params: {
    id: string;
    source: boolean | string;
  };
}

const PlaylistDetails: React.FC<IPlaylistDetailsProps> = ({ params }) => {
  const { id: playlistId, source } = params;
  const { data: playlistDetails, isLoading } = useGetPlaylistQuery({
    playlistId,
    source,
    redirectTo: '/playlist',
  });
  const currentTrack = useSelector(currentTrackSelector);

  const [isClient, setIsClient] = useState(false);
  useEffect(() => {
    setIsClient(true);
  }, []);

  return (
    <>
      {isClient && !isLoading ? (
        <MainContainerWrapper
          className="sm:min-h-auto bg-[#F5F5F5] md:min-w-[100%]"
          withBanner
        >
          <PlaylistDetailsBanner data={playlistDetails} />
          {playlistDetails?.songs && playlistDetails?.songs.length ? (
            <div
              className="xl:scroll-vertical bg-white px-8 pb-4 xs:overflow-y-hidden xs:px-4 sm:px-4 md:m-auto md:w-[80%] md:overflow-y-auto 4xl:w-[60%]"
              style={{
                maxHeight: `calc(100vh - 90px - ${currentTrack ? '260px' : '170px'} - 90px)`,
              }}
            >
              <div className="xs:w-[100%] sm:w-[100%]">
                {!isLoading ? (
                  playlistDetails?.songs?.map((song, index) => (
                    <SongCard
                      key={index}
                      variant="playlist"
                      data={song}
                      link="/song"
                    />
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
        <MainContainerWrapper
          className="sm:min-h-auto md:min-w-[100%]"
          withBanner
        >
          <div className="xl:scroll-vertical px-8 pb-4 xs:overflow-y-hidden xs:px-4 sm:px-4 md:m-auto md:w-[80%] md:overflow-y-auto 4xl:w-[60%]">
            <SkeletonLoading />
          </div>
        </MainContainerWrapper>
      )}
    </>
  );
};

export default PlaylistDetails;
