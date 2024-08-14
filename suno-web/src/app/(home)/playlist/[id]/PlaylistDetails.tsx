'use client';
import React, { useEffect, useState } from 'react';
import { LibrarySideBar } from '@/components/common/sidebar';
import DetailsBanner from '@/components/widgets/DetailsBanner';
import { MainWrapper, MainContainerWrapper } from '@/components/wrapper';
import SongCard from '@/components/song/songs';
import { useGetPlaylistDetailsQuery, useUpdatePlaylistMutation } from '@/store';
import SkeletonLoading from '@/components/common/SkeletonLoading';
import EmptyPlace from '@/components/widgets/EmptyPlace';
import { useUpdatePlaylistFormMutation } from '@/store';
import { MusicPlayer } from '@/components/player';
import { useSearchParams } from 'next/navigation';

interface IPlaylistDetailsProps {
  params: {
    id: string;
  };
}

const PlaylistDetails: React.FC<IPlaylistDetailsProps> = ({ params }) => {
  const { id: playlistId } = params;
  const searchParams = useSearchParams();
  const isEdit = searchParams.get('edit') ?? false;

  const { data: playlistDetails, isLoading } =
    useGetPlaylistDetailsQuery(playlistId);
  const [updatePlaylist, updatePlaylistResult] = useUpdatePlaylistMutation();
  const [playlistDetailsData, setPlaylistDetailsData] = useState<any>({});
  const [updatePlaylistForm, updatePlaylistFormResult] =
    useUpdatePlaylistFormMutation();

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

  // #region Submit Update FormData..
  const updateSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append('name', playlistDetailsData?.name);
    formData.append('description', playlistDetailsData?.description);
    formData.append('file', playlistDetailsData?.image_url);
    formData.append('is_public', playlistDetailsData?.is_public);

    updatePlaylistForm({
      playlistId,
      data: formData,
    });
  };

  const handleOption = (id: string, data: any) => {
    updatePlaylist({
      playlistId: id,
      data,
    });
  };

  return (
    <MainWrapper>
      <LibrarySideBar />
      {isClient && !isLoading ? (
        <MainContainerWrapper withBanner>
          <DetailsBanner
            data={playlistDetailsData}
            setData={setPlaylistDetailsData}
            handleSubmit={updateSubmit}
            handleOption={handleOption}
            isEdit={isEdit}
            isLoading={
              updatePlaylistResult?.isLoading ||
              updatePlaylistFormResult?.isLoading
            }
          />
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
      <MusicPlayer />
    </MainWrapper>
  );
};

export default PlaylistDetails;
