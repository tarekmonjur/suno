'use client';

import React, { useEffect, useState } from 'react';
import { MainContainerWrapper, ScrollWrapper } from '@/components/wrapper';
import SearchWithSortby, {
  IFilters,
} from '@/components/common/SearchWithSortby';
import SongCard from '@/components/song/songs';
import {
  addTracks,
  useAppDispatch,
  useFirebaseAuthUser,
  useGetUserSongsQuery,
} from '@/store';
import { ISong } from '@/shared/types';
import { Loading } from '@/components/common';

const SongsPage = (): React.ReactElement => {
  useFirebaseAuthUser();
  const dispatch = useAppDispatch();
  const [songs, setSongs] = useState<ISong[]>([]);
  const { data, isLoading } = useGetUserSongsQuery({});

  const handleFilter = (filter: IFilters) => {
    const songsData = data?.data ?? [];
    const results = [];

    for (const song of songsData) {
      if (filter?.is_like && song?.like_count <= 0) {
        continue;
      }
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

  const [isClient, setIsClient] = useState(false);
  useEffect(() => {
    dispatch(addTracks(data?.data ?? []));
    setSongs(data?.data ?? []);
    setIsClient(true);
  }, [data]);

  return (
    <MainContainerWrapper>
      <SearchWithSortby variant={'public-like'} onFilter={handleFilter} />
      <ScrollWrapper variant="songs">
        {isClient && isLoading && <Loading />}
        {(songs ?? []).map((song: ISong) => (
          <SongCard
            key={song?.id}
            isEdit={true}
            isOption={true}
            variant="songs"
            data={song}
            isEdit={true}
            isOption={true}
          />
        ))}
      </ScrollWrapper>
    </MainContainerWrapper>
  );
};

export default SongsPage;
