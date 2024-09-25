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
      const payload = {
        ...creteSong,
        continue_at:
          creteSong?.continue_at ||
          creteSong?.extend?.metadata?.duration ||
          undefined,
        extend: creteSong?.extend ? true : false,
        validation: undefined,
      };
      validateCreateSongRequest(payload as TCreateSong);
      dispatch(
        contextData({
          type: CREATE_SONG_TYPE,
          payload: {
            ...creteSong,
            validation: {},
          },
        }),
      );
      const response = await generateSong(payload);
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

  const clearExtend = () => {
    dispatch(
      contextData({
        type: CREATE_SONG_TYPE,
        payload: {},
      }),
    );
  };

  return (
    <div className="w-full xs:mx-2 xs:my-4 sm:mx-2 sm:my-4">
      <form
        className={`flex w-full flex-col items-center rounded-md border-2 border-gray-300 bg-white p-2 ${creteSong?.validation?.error?.prompt && 'border-red-500'}`}
      >
        <textarea
          value={creteSong?.prompt}
          onChange={handleInputChange}
          placeholder="Enter your own lyrics or describe a song about wanting to be with you"
          className={`text-md min-h-20 w-full flex-auto xs:text-sm sm:text-sm ${!creteSong?.prompt ? 'resize-none' : 'min-h-28'} font-normal focus:outline-none sm:w-full`}
        />
        <div
          className={`flex w-full items-end ${creteSong?.custom ? 'flex-row justify-between' : 'flex-col'}`}
        >
          <button
            onClick={handleGenerateLyrics}
            disabled={
              generateLyricsResult?.isLoading ||
              getLyricsResult?.isLoading ||
              !creteSong?.custom
            }
            className={`${creteSong?.custom ? 'visible' : 'hidden'} flex items-center rounded bg-gradient-to-r from-[#E2335E] via-[#3E41F1] to-[#24AFD4] text-sm text-white xs:px-2 xs:py-1 sm:px-2 sm:py-1 md:px-2 md:py-1`}
          >
            {(generateLyricsResult?.isLoading ||
              getLyricsResult?.isLoading) && <Loading type="btn" size={4} />}
            <span>
              {!creteSong?.prompt
                ? 'Generate Random Lyrics'
                : 'Generate Lyrics'}
            </span>
          </button>

          <div className="flex gap-1">
            {creteSong?.extend?.id && (
              <button
                onClick={clearExtend}
                className="flex items-center justify-center rounded bg-[#E2335E] px-2 py-1 text-xl text-white"
              >
                Close
              </button>
            )}

            <button
              onClick={handleSubmit}
              disabled={
                generateLyricsResult?.isLoading ||
                getLyricsResult?.isLoading ||
                generateSongResult?.isLoading
              }
              className="flex items-center justify-center gap-1 rounded bg-gradient-to-r from-[#E2335E] via-[#3E41F1] to-[#24AFD4] px-2 py-1 text-xl text-white"
            >
              {creteSong?.extend?.id ? (
                <span>Extend</span>
              ) : (
                <span>Create</span>
              )}
              {generateSongResult?.isLoading ? (
                <Loading type="btn" size={6} />
              ) : (
                <CreateMusicIcon height={28} />
              )}
            </button>
          </div>
        </div>
      </form>
      <span className="mt-1 text-xs text-red-500">
        {creteSong?.validation?.error?.prompt?.[0]}
      </span>
    </div>
  );
};

export default CreateInput;
