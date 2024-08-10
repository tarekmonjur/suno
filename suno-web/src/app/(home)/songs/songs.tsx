'use client';

import React, { useEffect, useState } from 'react';
import { MainContainerWrapper, ScrollWrapper } from '@/components/wrapper';
import SearchWithSortby, {
  IFilters,
} from '@/components/common/SearchWithSortby';
import SongCard from '@/components/song/songs';
import {
  addCurrentTrack,
  addTracks,
  currentTrackSelector,
  isPlaySelector,
  playTrack,
  useAppDispatch,
  useGetUserSongsQuery,
} from '@/store';
import { ISong } from '@/shared/types';
import { Loading } from '@/components/common';
import { useSelector } from 'react-redux';

const SongsPage = (): React.ReactElement => {
  const dispatch = useAppDispatch();
  const [songs, setSongs] = useState<ISong[]>([]);
  const { data, isLoading } = useGetUserSongsQuery({});

  const currentTrack = useSelector(currentTrackSelector);
  const isPlay = useSelector(isPlaySelector);

  const handleFilter = (filter: IFilters) => {
    console.log(filter);
    const songsData = data?.data ?? [];
    const results = [];

    for (const song of songsData) {
      console.log(song);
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

  const handleCurrentTrack = (song: ISong, play: boolean) => {
    if (currentTrack?.id !== song?.id) {
      dispatch(addCurrentTrack(song));
    }
    dispatch(playTrack(play));
  };

  useEffect(() => {
    dispatch(addTracks(data?.data ?? []));
    setSongs(data?.data ?? []);
  }, [data]);

  console.log(songs);

  return (
    <MainContainerWrapper>
      <SearchWithSortby variant={'public-like'} onFilter={handleFilter} />
      <ScrollWrapper variant="songs">
        {isLoading && <Loading />}
        {(songs ?? []).map((song: ISong) => (
          <SongCard
            key={song?.id}
            variant="songs"
            data={song}
            isLoading={true}
            isPlay={currentTrack?.id == song?.id ? isPlay : false}
            onPlay={handleCurrentTrack}
            isOption={true}
          />
        ))}
      </ScrollWrapper>
    </MainContainerWrapper>
  );
};

export default SongsPage;
