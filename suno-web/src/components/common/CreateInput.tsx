'use client';

import React, { useState } from 'react';
import { CreateMusicIcon } from '../common/Icons';

const CreateInput: React.FC = () => {
  const [inputValue, setInputValue] = useState<string>('');

  const handleInputChange = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
    setInputValue(event.target.value);
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    // Handle form submission logic here
    console.log('Form submitted with value:', inputValue);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="sticky top-0 flex w-full items-center rounded-md border-2 border-gray-300 bg-gray-100 p-2 xs:mx-2 xs:my-4 sm:mx-2 sm:my-4"
      style={{ top: '20px' }}
    >
      <textarea
        value={inputValue}
        onChange={handleInputChange}
        placeholder="An electronic ballad song about wanting to be with you"
        className="text-md flex-auto resize-none bg-gray-100 font-normal focus:outline-none sm:w-full"
      />
      <button
        type="submit"
        className="ml-4 flex items-center gap-2 rounded bg-gradient-to-r from-[#E2335E] via-[#3E41F1] to-[#24AFD4] px-6 py-4 text-lg text-white xs:px-2 xs:py-2 sm:px-2 sm:py-2 md:px-2 md:py-2 lg:px-4 lg:py-4"
      >
        <span>Create</span>
        <CreateMusicIcon />
      </button>
    </form>
  );
};

export default CreateInput;
