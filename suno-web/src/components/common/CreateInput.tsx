'use client';

import React, { useState } from 'react';
import { CreateMusicIcon } from '../common/Icons';

const CreateInput: React.FC = () => {
  const [inputValue, setInputValue] = useState<string>('');

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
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
      className="w-full flex items-center bg-gray-100 border-2 border-gray-300 rounded-md p-2 sticky top-0 
        xs:my-4 xs:mx-2 sm:my-4 sm:mx-2"
      style={{ top: '20px' }}
    >
      <textarea
        type="text"
        value={inputValue}
        onChange={handleInputChange}
        placeholder="An electronic ballad song about wanting to be with you"
        className="flex-auto bg-gray-100 font-normal text-md sm:w-full focus:outline-none resize-none"
      />
      <button
        type="submit"
        className="flex items-center text-white text-lg gap-2 rounded ml-4 py-4 px-6 bg-gradient-to-r from-[#E2335E] via-[#3E41F1] to-[#24AFD4]
          xs:py-2 xs:px-2 sm:py-2 sm:px-2 md:py-2 md:px-2 lg:py-4 lg:px-4"
      >
        <span>Create</span>
        <CreateMusicIcon />
      </button>
    </form>
  );
};

export default CreateInput;
