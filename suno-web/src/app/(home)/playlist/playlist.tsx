'use client';
import React, { useState } from 'react';
import { LibrarySideBar } from '@/components/common/sidebar';
import BottomMusicPlayer from '@/components/common/BottomMusicPlayer';
import SearchWithSortby from '@/components/common/SearchWithSortby';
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
  useGetPlaylistsQuery,
  useUpdatePlaylistMutation,
} from '@/store';
import DeleteConfirmationModal from '@/components/widgets/DeleteModal';

const Playlist: React.FC = () => {
  const { data, isLoading, isError, refetch } = useGetPlaylistsQuery();
  const [createPlaylist, playlistResults] = useCreatePlaylistMutation();
  const [updatePlaylist, updatePlaylistResult] = useUpdatePlaylistMutation();
  const [searchTerm, setSearchTerm] = useState('');
  const [openDeleteModal, setOpenDeleteModal] = useState(false);
  const [selectedPlaylistId, setSelectedPlaylistId] = useState<string | null>(
    null,
  );

  // Filtered playlist data based on the search term
  // #region Search Filter
  const filteredData = data?.filter((item: any) =>
    item.name.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  // Create Playlist handler
  // #region Create Playlist
  const handleCreatePlaylist = async () => {
    try {
      await createPlaylist({}).unwrap();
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
        }).unwrap();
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

  // Render Playlists
  //  #region Render Playlist Cards
  const renderPlaylistCards = () => {
    if (isError) {
      return <div>Error: Failed to fetch data</div>;
    }

    if (filteredData && filteredData.length) {
      return filteredData.map((item: any, index: number | string) => (
        <PlaylistCard
          key={index}
          item={item}
          setPlaylistIdToTrash={setPlaylistIdToTrash}
        />
      ));
    }
    return null;
  };

  return (
    <>
      <MainWrapper>
        <LibrarySideBar />

        <MainContainerWrapper>
          <SearchWithSortby
            variant={'sort'}
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
          />

          <DeleteConfirmationModal
            isOpen={openDeleteModal}
            onClose={() => setOpenDeleteModal(false)}
            onConfirm={handleMoveTooTrash}
            itemName="Playlist"
            isLoading={updatePlaylistResult?.isLoading}
          />

          {isLoading ? (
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
              {renderPlaylistCards()}
            </ScrollWrapper>
          )}
        </MainContainerWrapper>

        <BottomMusicPlayer />
      </MainWrapper>
    </>
  );
};

export default Playlist;
