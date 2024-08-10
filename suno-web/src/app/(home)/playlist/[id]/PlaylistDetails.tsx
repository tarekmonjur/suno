'use client';
import React, { useEffect } from 'react';
import { LibrarySideBar } from '@/components/common/sidebar';
import Footer from '@/components/common/BottomMusicPlayer';
import DetailsBanner from '@/components/widgets/DetailsBanner';
import { MainWrapper, MainContainerWrapper } from '@/components/wrapper';
import SongCard from '@/components/song/songs';
import { useGetPlaylistDetailsMutation } from '@/store';
import SkeletonLoading from '@/components/common/SkeletonLoading';
import EmptyPlace from '@/components/widgets/EmptyPlace';
import { IPlaylist } from '@/shared/types';

interface IPlaylistDetailsProps {
  params: {
    id: string;
  };
}

const PlaylistDetails: React.FC<IPlaylistDetailsProps> = ({ params }) => {
  const { id: playlistId } = params;
  const [getPlaylistDetails, playlistDetailsResult] =
    useGetPlaylistDetailsMutation();
  const playlistDetails = playlistDetailsResult?.data as IPlaylist;

  // Fetch Playlist Details
  // #region Fetch Playlist
  useEffect(() => {
    if (playlistId) {
      getPlaylistDetails(playlistId);
    }
  }, [playlistId, getPlaylistDetails]);

  return (
    <MainWrapper>
      <LibrarySideBar />
      {!playlistDetailsResult?.isLoading ? (
        <MainContainerWrapper withBanner>
          <DetailsBanner details={playlistDetails} />
          {playlistDetails?.songs && playlistDetails?.songs.length ? (
            <div
              className="xl:scroll-vertical xs:overflow-y-hidden xl:overflow-y-auto"
              style={{ maxHeight: 'calc(100vh - 90px - 260px - 90px)' }}
            >
              <div className="xs:ml-0 xs:w-[100%] xs:px-1 sm:ml-0 sm:w-[100%] sm:px-1 md:ml-[1rem] xl:ml-[2rem] xl:w-[95%]">
                {playlistDetails?.songs?.map((song, index) => (
                  <SongCard 
                    key={index} 
                    variant="playlist" 
                    data={song}
                    isEdit 
                    isOption 
                  />
                ))}
              </div>
            </div>
          ) : (
            <EmptyPlace />
          )}
        </MainContainerWrapper>
      ) : (
        <MainContainerWrapper withBanner>
          <SkeletonLoading />
        </MainContainerWrapper>
      )}
      <Footer />
    </MainWrapper>
  );
};

export default PlaylistDetails;
