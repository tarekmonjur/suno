'use client';

import React, { useEffect, useState } from 'react';
import { CreateMusicIcon } from '../common/Icons';
import { useSelector } from 'react-redux';
import {
  contextSelector,
  contextData,
  useAppDispatch,
  useGenerateLyricsMutation,
} from '@/store';
import { Loading } from '@/components/common/Loading';
import { IUnsafeObject } from '@/shared/types';

const CreateInput: React.FC = () => {
  const creteSong = useSelector(contextSelector).creteSong;
  const dispatch = useAppDispatch();
  const [generateLyrics, generateLyricsResult] = useGenerateLyricsMutation();
  const [inputValue, setInputValue] = useState<string>('');

  const handleInputChange = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
    setInputValue(event.target.value);
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    // Handle form submission logic here
    console.log('Form submitted with value:', inputValue);
  };

  const handleGenerateLyrics = async () => {
    const result = await generateLyrics({ prompt: inputValue });
    dispatch(
      contextData({
        type: 'creteSong',
        payload: {
          ...creteSong,
          ...(result?.data?.data as unknown as IUnsafeObject),
        },
      }),
    );
  };

  useEffect(() => {
    setInputValue(creteSong?.description ?? '');
  }, [creteSong?.description]);

  return (
    <form
      onSubmit={handleSubmit}
      className="sticky top-0 flex w-full items-center rounded-md border-2 border-gray-300 bg-gray-100 p-2 xs:mx-2 xs:my-4 sm:mx-2 sm:my-4"
      style={{ top: '20px' }}
    >
      <div className="flex-column w-full">
        <textarea
          value={inputValue}
          onChange={handleInputChange}
          placeholder="An electronic ballad song about wanting to be with you"
          className={`text-md min-h-10 w-full flex-auto bg-gray-100 ${!inputValue ? 'resize-none' : ''} font-normal focus:outline-none sm:w-full`}
        />
        <button
          onClick={handleGenerateLyrics}
          disabled={generateLyricsResult?.isLoading || !creteSong?.custom}
          className={`${creteSong?.custom ? 'visible' : 'hidden'} flex items-center rounded bg-gradient-to-r from-[#E2335E] via-[#3E41F1] to-[#24AFD4] text-sm text-white xs:px-2 xs:py-2 sm:px-2 sm:py-2 md:px-2 md:py-1`}
        >
          {generateLyricsResult?.isLoading && <Loading type="btn" size={4} />}
          <span>
            {inputValue === '' ? 'Generate Random Lyrics' : 'Generate Lyrics'}
          </span>
        </button>
      </div>

      <button
        type="submit"
        disabled={generateLyricsResult?.isLoading}
        className="ml-4 flex items-center gap-2 rounded bg-gradient-to-r from-[#E2335E] via-[#3E41F1] to-[#24AFD4] px-6 py-6 text-xl text-white xs:px-2 xs:py-4 sm:px-4 sm:py-4 md:px-2 md:py-6 lg:px-4 lg:py-6"
      >
        <span>Create</span>
        <CreateMusicIcon />
      </button>
    </form>
  );
};

export default CreateInput;
