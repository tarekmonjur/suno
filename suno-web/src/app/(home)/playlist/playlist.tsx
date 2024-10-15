'use client';
import React, { useEffect, useState } from 'react';
import SearchWithSortby, {
  IFilters,
} from '@/components/common/SearchWithSortby';
import PlaylistPlayCard from '@/components/playlists/PlaylistPlayCard';
import SkeletonLoading from '@/components/common/SkeletonLoading';
import { ScrollWrapper } from '@/components/wrapper';
import {
  contextPlaylists,
  useAppDispatch,
  useGetPlaylistsQuery,
} from '@/store';
import { IPlaylist } from '@/shared/types';

const Playlist: React.FC = () => {
  const dispatch = useAppDispatch();
  const [queryParams, setQueryParams] = useState({ sort_by: 'latest' });
  const { data, isLoading } = useGetPlaylistsQuery({
    is_recent: queryParams?.sort_by == 'latest',
    is_popular: queryParams?.sort_by == 'popular',
    is_public: true,
  });
  const [playlist, setPlaylist] = useState<IPlaylist[]>([]);

  // #region Select Filter
  const handleSelectFilter = (selected: string) => {
    setQueryParams((prev) => ({
      ...prev,
      sort_by: selected,
    }));
  };

  // #region Search Filter
  // Handle Search and filter
  const handleSearchFilter = (filter: IFilters) => {
    const result = (data?.data ?? [])?.filter((item: IPlaylist) =>
      item.name.toLowerCase().includes((filter?.search ?? '').toLowerCase()),
    );
    setPlaylist(result ?? []);
  };

  const [isClient, setIsClient] = useState(false);
  useEffect(() => {
    setIsClient(true);
    setPlaylist(data?.data ?? []);
    dispatch(contextPlaylists(data?.data ?? []));
  }, [data]);

  return (
    <>
      <SearchWithSortby
        variant={'sort'}
        onFilter={handleSearchFilter}
        onSelect={handleSelectFilter}
      />

      {isClient && isLoading ? (
        <SkeletonLoading variant="multiple" />
      ) : (
        <ScrollWrapper variant={'playlist'}>
          {isClient &&
            (playlist ?? [])?.map((item: any, index: number | string) => (
              <PlaylistPlayCard key={index} playlist={item} />
            ))}
        </ScrollWrapper>
      )}
    </>
  );
};

export default Playlist;
