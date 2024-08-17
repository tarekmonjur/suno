'use client';

import { useSearchParams } from 'next/navigation';
import { ScrollWrapper } from '@/components/wrapper';
import SearchSongs from '@/components/home/SearchSongs';
import SongCard from '@/components/song';
import {
  addTracks,
  useAppDispatch,
  useGetSongsQuery,
  contextSongs,
} from '@/store';
import { useEffect, useState } from 'react';
import { ISong } from '@/shared/types';
import SkeletonLoading from '@/components/common/SkeletonLoading';

const SearchSong = () => {
  const dispatch = useAppDispatch();
  const searchQuery = useSearchParams().get('query');
  const [search, setSearch] = useState(searchQuery ?? '');
  const [songs, setSongs] = useState<ISong[]>([]);
  const { data, isLoading, isFetching } = useGetSongsQuery({
    search: search ?? setSearch,
    is_public: true,
  });

  const handleSearch = async (searchInput?: string) => {
    if (searchInput) {
      window.history.pushState(null, '', `?query=${searchInput}`);
      setSearch(searchInput);
    }
  };

  useEffect(() => {
    dispatch(addTracks(data?.data ?? []));
    setSongs(data?.data ?? []);
    dispatch(contextSongs(data?.data));
  }, [data]);

  return (
    <>
      <SearchSongs
        className="xs:mt-5 sm:mt-8 md:mt-10 lg:mt-14"
        searchInput={search}
        onSearch={handleSearch}
        isLoading={isFetching || isLoading}
      />
      <ScrollWrapper variant="search" className="mt-2 gap-4">
        {isLoading || isFetching ? (
          <SkeletonLoading variant="song" />
        ) : (
          (songs ?? data?.data).map((song, index) => (
            <SongCard key={index} variant="search" data={song} link="/song" />
          ))
        )}
      </ScrollWrapper>
    </>
  );
};

export default SearchSong;
