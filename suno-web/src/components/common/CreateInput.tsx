'use client';

import React, { FormEvent } from 'react';
import { CreateMusicIcon } from '@/components/common/Icons';
import { useSelector } from 'react-redux';
import {
  contextSelector,
  contextData,
  useAppDispatch,
  useGenerateLyricsMutation,
  useGetLyricsMutation,
  CREATE_SONG_TYPE,
  useGenerateSongMutation,
} from '@/store';
import { Loading } from '@/components/common/Loading';
import { IUnsafeObject, TCreateSong } from '@/shared/types';
import {
  validateCreateSongRequest,
  ValidationError,
} from '@/shared/validations';
import { ToastErrorMessage } from '@/components/wrapper';

const CreateInput: React.FC = () => {
  const creteSong = useSelector(contextSelector).creteSong;
  const dispatch = useAppDispatch();
  const [generateLyrics, generateLyricsResult] = useGenerateLyricsMutation();
  const [getLyrics, getLyricsResult] = useGetLyricsMutation();
  const [generateSong, generateSongResult] = useGenerateSongMutation();

  const handleInputChange = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
    dispatch(
      contextData({
        type: CREATE_SONG_TYPE,
        payload: {
          ...creteSong,
          prompt: event.target.value,
        },
      }),
    );
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    try {
      validateCreateSongRequest(creteSong as TCreateSong);
      dispatch(
        contextData({
          type: CREATE_SONG_TYPE,
          payload: {
            ...creteSong,
            validation: {},
          },
        }),
      );
      const response = await generateSong({ ...creteSong });
      if (response.data?.success) {
        dispatch(
          contextData({
            type: CREATE_SONG_TYPE,
            payload: { result: response?.data, loading: true },
          }),
        );
      }
    } catch (error) {
      if (error instanceof ValidationError) {
        dispatch(
          contextData({
            type: CREATE_SONG_TYPE,
            payload: {
              ...creteSong,
              validation: {
                valid: false,
                error: error?.format,
                message: error?.message,
              },
            },
          }),
        );
        ToastErrorMessage({
          title: error?.message,
        });
      } else {
        const { message } = error as unknown as IUnsafeObject<any>;
        dispatch(
          contextData({
            type: CREATE_SONG_TYPE,
            payload: {
              ...creteSong,
              validation: {
                valid: false,
                error: {},
                message: message,
              },
            },
          }),
        );
        ToastErrorMessage({
          title: message,
        });
      }
    }
  };

  const handleGenerateLyrics = async () => {
    const response = await generateLyrics({
      prompt: creteSong?.prompt,
    });
    if (response.data?.success) {
      const { id } = response?.data?.data as IUnsafeObject;
      const result = await getLyrics(id as string);

      if (result.data?.success) {
        const { title, text: prompt } = result?.data
          ?.data as unknown as IUnsafeObject;
        dispatch(
          contextData({
            type: CREATE_SONG_TYPE,
            payload: {
              ...creteSong,
              ...{ title, prompt },
            },
          }),
        );
      }
    }
  };

  return (
    <form
      className={`sticky top-0 flex w-full items-center rounded-md border-2 border-gray-300 bg-gray-100 p-2 xs:mx-2 xs:my-4 sm:mx-2 sm:my-4 ${creteSong?.validation?.error?.prompt && 'border-red-500'}`}
      style={{ top: '20px' }}
    >
      <div className="flex-column w-full">
        <textarea
          value={creteSong?.prompt}
          onChange={handleInputChange}
          placeholder="An electronic ballad song about wanting to be with you"
          className={`text-md min-h-10 w-full flex-auto bg-gray-100 ${!creteSong?.prompt ? 'resize-none' : ''} font-normal focus:outline-none sm:w-full`}
        />
        <button
          onClick={handleGenerateLyrics}
          disabled={
            generateLyricsResult?.isLoading ||
            getLyricsResult?.isLoading ||
            !creteSong?.custom
          }
          className={`${creteSong?.custom ? 'visible' : 'hidden'} flex items-center rounded bg-gradient-to-r from-[#E2335E] via-[#3E41F1] to-[#24AFD4] text-sm text-white xs:px-2 xs:py-2 sm:px-2 sm:py-2 md:px-2 md:py-1`}
        >
          {(generateLyricsResult?.isLoading || getLyricsResult?.isLoading) && (
            <Loading type="btn" size={4} />
          )}
          <span>
            {creteSong?.prompt === ''
              ? 'Generate Random Lyrics'
              : 'Generate Lyrics'}
          </span>
        </button>
        <span className="text-xs text-red-500">
          {creteSong?.validation?.error?.prompt?.[0]}
        </span>
      </div>

      <button
        onClick={handleSubmit}
        disabled={
          generateLyricsResult?.isLoading ||
          getLyricsResult?.isLoading ||
          generateSongResult?.isLoading
        }
        className="ml-4 flex items-center gap-2 rounded bg-gradient-to-r from-[#E2335E] via-[#3E41F1] to-[#24AFD4] px-6 py-6 text-xl text-white xs:px-2 xs:py-4 sm:px-4 sm:py-4 md:px-2 md:py-6 lg:px-4 lg:py-6"
      >
        <span>Create</span>
        {generateSongResult?.isLoading ? (
          <Loading type="btn" size={6} />
        ) : (
          <CreateMusicIcon />
        )}
      </button>
    </form>
  );
};

export default CreateInput;
