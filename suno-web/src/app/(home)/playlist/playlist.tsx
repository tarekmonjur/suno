'use client';
import React, { useEffect, useState } from 'react';
import { LibrarySideBar } from '@/components/common/sidebar';
import BottomMusicPlayer from '@/components/common/BottomMusicPlayer';
import SearchWithSortby, {
  IFilters,
} from '@/components/common/SearchWithSortby';
import PlaylistCard from '@/components/widgets/PlaylistCard';
import AddPlaylistButton from '@/components/widgets/AddPlaylistButton';
import SkeletonLoading from '@/components/common/SkeletonLoading';
import {
  MainWrapper,
  MainContainerWrapper,
  ScrollWrapper,
} from '@/components/wrapper';
import {
  useCreatePlaylistMutation,
  useGetUserPlaylistsQuery,
  useUpdatePlaylistMutation,
} from '@/store';
import DeleteConfirmationModal from '@/components/widgets/DeleteModal';
import { IPlaylist } from '@/shared/types';

const Playlist: React.FC = () => {
  const { data, isLoading, refetch } = useGetUserPlaylistsQuery({
    sort_by: 'desc',
  });
  const [playlist, setPlaylist] = useState<IPlaylist[]>([]);
  const [createPlaylist, playlistResults] = useCreatePlaylistMutation();
  const [updatePlaylist, updatePlaylistResult] = useUpdatePlaylistMutation();
  const [openDeleteModal, setOpenDeleteModal] = useState(false);
  const [selectedPlaylistId, setSelectedPlaylistId] = useState<string | null>(
    null,
  );

  // Filtered playlist data based on the search term
  // #region Search Filter

  // Handle Search and filter
  const handleSearchFilter = (filter: IFilters) => {
    const result = data?.filter((item: IPlaylist) =>
      item.name.toLowerCase().includes((filter?.search ?? '').toLowerCase()),
    );
    setPlaylist(result ?? []);
  };

  // Create Playlist handler
  // #region Create Playlist
  const handleCreatePlaylist = async () => {
    try {
      await createPlaylist();
      refetch();
    } catch (error) {
      console.log('ERROR here while trying to create playlist -- ', error);
    }
  };

  // #region Move to Trash API Call
  const handleMoveTooTrash = async () => {
    if (selectedPlaylistId) {
      try {
        await updatePlaylist({
          playlistId: selectedPlaylistId,
          data: {
            is_trashed: true,
          },
        });
        setOpenDeleteModal(false);
        refetch();
      } catch (error) {
        setOpenDeleteModal(false);
        console.log(
          'ERROR here while trying to move playlist to trash -- ',
          error,
        );
      }
    }
  };

  // Select Playlist to Trash
  const setPlaylistIdToTrash = async (playlistId: string): Promise<void> => {
    setSelectedPlaylistId(playlistId);
    setOpenDeleteModal(true);
  };

  const [isClient, setIsClient] = useState(false);
  useEffect(() => {
    setIsClient(true);
    setPlaylist(data ?? []);
  }, [data]);

  return (
    <>
      <MainWrapper>
        <LibrarySideBar />

        <MainContainerWrapper>
          <SearchWithSortby variant={'sort'} onFilter={handleSearchFilter} />

          <DeleteConfirmationModal
            isOpen={openDeleteModal}
            onClose={() => setOpenDeleteModal(false)}
            onConfirm={handleMoveTooTrash}
            itemName="Playlist"
            isLoading={updatePlaylistResult?.isLoading}
          />

          {isClient && isLoading ? (
            <>
              <SkeletonLoading variant="multiple" />
              <SkeletonLoading variant="multiple" />
            </>
          ) : (
            <ScrollWrapper variant={'playlist'}>
              <AddPlaylistButton
                onClick={handleCreatePlaylist}
                isLoading={playlistResults?.isLoading}
              />

              {playlistResults?.isLoading ? (
                <SkeletonLoading variant="single-card" />
              ) : null}

              {isClient &&
                playlist?.map((item: any, index: number | string) => (
                  <PlaylistCard
                    key={index}
                    item={item}
                    setPlaylistIdToTrash={setPlaylistIdToTrash}
                  />
                ))}
            </ScrollWrapper>
          )}
        </MainContainerWrapper>

        <BottomMusicPlayer />
      </MainWrapper>
    </>
  );
};

export default Playlist;
