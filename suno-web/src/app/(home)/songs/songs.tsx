'use client';

import React, { useEffect, useState } from 'react';
import {
  MainContainerWrapper,
  ScrollWrapper,
  ToastMessage,
  ToastWarningMessage,
} from '@/components/wrapper';
import SearchWithSortby, {
  IFilters,
} from '@/components/common/SearchWithSortby';
import SongCard from '@/components/song/songs';
import {
  addTracks,
  useAppDispatch,
  useFirebaseAuthUser,
  useGetUserSongsQuery,
  useAddSongToPlaylistMutation,
  useUpdateSongFieldsMutation,
} from '@/store';
import { ISong } from '@/shared/types';
import { useSearchParams, useRouter } from 'next/navigation';
import SkeletonLoader from '@/components/common/SkeletonLoading';
import ConfirmationModal from '@/components/widgets/ConfirmationModal';

const SongsPage = (): React.ReactElement => {
  useFirebaseAuthUser();
  const dispatch = useAppDispatch();
  const router = useRouter();
  const [songs, setSongs] = useState<ISong[]>([]);
  const [filter, setFilter] = useState({});
  const { data, isLoading, refetch } = useGetUserSongsQuery(filter);
  const [addSongToPlaylist, playlistUpdated] = useAddSongToPlaylistMutation();
  const [updateSongField, updateSongFieldsResult] =
    useUpdateSongFieldsMutation();
  const searchParams = useSearchParams();
  const selectedPlaylistId =
    (searchParams.get('playlist_id') as string) ?? undefined;
  const [openDeleteModal, setOpenDeleteModal] = useState(false);
  const [selectedSongId, setSelectedSongId] = useState<string | null>(null);

  const handleFilter = (filter: IFilters) => {
    if (Object.hasOwn(filter, 'is_like')) {
      setFilter(filter);
      return;
    }
    const songsData = data?.data ?? [];
    const results = [];

    for (const song of songsData) {
      if (filter?.is_public && !song?.is_public) {
        continue;
      }
      const searchReg = new RegExp(filter?.search ?? '', 'i');
      if (
        filter?.search &&
        song?.title?.search(searchReg) < 0 &&
        song?.metadata?.prompt?.search(searchReg) < 0
      ) {
        continue;
      }
      results.push(song);
    }
    setSongs(results);
    dispatch(addTracks(results));
  };

  // #region Add Song to Playlist
  const handleAddToPlaylist = (songId: string | undefined) => {
    if (!selectedPlaylistId) {
      ToastWarningMessage({
        type: 'warning',
        title: 'Add from Playlist',
        message: 'Please select from playlist option to add song.',
      });
      router.push(`/playlists`);
    }

    if (selectedPlaylistId && songId) {
      addSongToPlaylist({ playlistId: selectedPlaylistId, songId });
    }
  };

  // #region Move to Trash
  const setupMoveToTrashModal = (trackId: string) => {
    if (trackId) {
      setSelectedSongId(trackId);
      setOpenDeleteModal(true);
    }
  };

  // HANDLE MOVE TO TRASH
  const handleMoveToTrash = async () => {
    if (selectedSongId) {
      await updateSongField({
        songId: selectedSongId,
        data: {
          is_trashed: true,
        },
      });
      setOpenDeleteModal(false);
      setSelectedSongId(null);
      refetch();
    }
  };

  // Redirect after song added to playlist..
  useEffect(() => {
    if (playlistUpdated?.isSuccess && selectedPlaylistId) {
      router.push(`/playlists/${selectedPlaylistId}`);
    }

    if (playlistUpdated?.isLoading) {
      ToastMessage({
        title: 'Adding to playlist...',
        message: 'Please wait while song is being added to playlist.',
      });
    }
  }, [playlistUpdated]);

  const [isClient, setIsClient] = useState(false);
  useEffect(() => {
    dispatch(addTracks(data?.data ?? []));
    setSongs(data?.data ?? []);
    setIsClient(true);
  }, [data]);

  return (
    <MainContainerWrapper>
      <SearchWithSortby variant={'public-like'} onFilter={handleFilter} />

      <ConfirmationModal
        title="Trash Confirmation"
        description="Are you sure you want to delete this"
        confirmBtnText="Move to Trash"
        isOpen={openDeleteModal}
        onClose={() => setOpenDeleteModal(false)}
        onConfirm={handleMoveToTrash}
        itemName="Song"
        isLoading={updateSongFieldsResult?.isLoading}
      />

      <ScrollWrapper variant="songs">
        {isClient && isLoading && <SkeletonLoader variant="song" />}
        {isClient &&
          !isLoading &&
          (songs ?? []).map((song: ISong) => (
            <SongCard
              key={song?.id}
              isEdit={true}
              isOption={true}
              variant="songs"
              data={song}
              handleAddToPlaylist={handleAddToPlaylist}
              setupMoveToTrashModal={setupMoveToTrashModal}
              link="/songs"
              isLoading={!['complete', 'completed'].includes(song.status)}
            />
          ))}
      </ScrollWrapper>
    </MainContainerWrapper>
  );
};

export default SongsPage;
