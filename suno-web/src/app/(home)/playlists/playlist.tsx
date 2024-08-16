'use client';
import React, { useEffect, useState } from 'react';
import SearchWithSortby, {
  IFilters,
} from '@/components/common/SearchWithSortby';
import PlaylistCard from '@/components/playlists/PlaylistCard';
import AddPlaylistButton from '@/components/playlists/AddPlaylistButton';
import SkeletonLoading from '@/components/common/SkeletonLoading';
import { ScrollWrapper } from '@/components/wrapper';
import {
  useCreatePlaylistMutation,
  useGetUserPlaylistsQuery,
  useUpdatePlaylistMutation,
} from '@/store';
import ConfirmationModal from '@/components/widgets/ConfirmationModal';
import { IPlaylist } from '@/shared/types';

const Playlist: React.FC = () => {
  const [queryParams, setQueryParams] = useState({ sort_by: 'latest' });
  const { data, isLoading, refetch } = useGetUserPlaylistsQuery(queryParams);
  const [playlist, setPlaylist] = useState<IPlaylist[]>([]);
  const [createPlaylist, playlistResults] = useCreatePlaylistMutation();
  const [updatePlaylist, updatePlaylistResult] = useUpdatePlaylistMutation();
  const [openDeleteModal, setOpenDeleteModal] = useState(false);
  const [selectedPlaylistId, setSelectedPlaylistId] = useState<string | null>(
    null,
  );

  console.log('DATA HERE -- ', data);

  // #region Select Filter
  const handleSelectFilter = (selected: string) => {
    setQueryParams((prev) => ({
      ...prev,
      sort_by: selected,
    }));
  };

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
        setSelectedPlaylistId(null);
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
  const setPlaylistIdToTrash = (playlistId: string): void => {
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
      <SearchWithSortby
        variant={'sort'}
        onFilter={handleSearchFilter}
        onSelect={handleSelectFilter}
      />

      <ConfirmationModal
        title="Trash Confirmation"
        description="Are you sure you want to delete this"
        confirmBtnText="Move to Trash"
        isOpen={openDeleteModal}
        onClose={() => setOpenDeleteModal(false)}
        onConfirm={handleMoveTooTrash}
        itemName="Playlist"
        isLoading={updatePlaylistResult?.isLoading}
      />

      {isClient && isLoading ? (
        <SkeletonLoading variant="multiple" />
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
    </>
  );
};

export default Playlist;
