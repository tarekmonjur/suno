'use client';

import { useSearchParams } from 'next/navigation';
import { ScrollWrapper } from '@/components/wrapper';
import SearchSongs from '@/components/home/SearchSongs';
import SongCard from '@/components/song';
import { addTracks, useAppDispatch, useGetSongsQuery } from '@/store';
import { useEffect, useState } from 'react';
import { ISong } from '@/shared/types';

const Search = () => {
  const dispatch = useAppDispatch();
  const searchQuery = useSearchParams().get('query');
  const [search, setSearch] = useState(searchQuery ?? '');
  const [songs, setSongs] = useState<ISong[]>([]);
  const { data, isLoading, isFetching } = useGetSongsQuery({
    search: search ?? setSearch,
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
  }, [data]);

  return (
    <>
      <SearchSongs
        className="xs:mt-5 sm:mt-8 md:mt-10 lg:mt-14"
        searchInput={search}
        onSearch={handleSearch}
        isLoading={isFetching || isLoading}
      />
      <ScrollWrapper variant="search" className="pb-10">
        {(songs ?? data?.data).map((song, index) => (
          <SongCard key={index} variant="search" data={song} />
        ))}
      </ScrollWrapper>
    </>
  );
};

export default Search;
