'use client';
import { BG_GRADIENT } from '@/shared/const';
import React, { useEffect, useRef } from 'react';

interface IOptionsProps {
  showOptions?: boolean;
  setShowOptions: any;
  handleClickOptions?: (event: any, option: string) => void;
  options: string[];
  className?: string;
}

const Options: React.FC<IOptionsProps> = ({
  showOptions,
  setShowOptions,
  handleClickOptions,
  options,
  className,
}) => {
  const optionsRef = useRef<HTMLDivElement>(null);

  // Add event listener for click outside options
  useEffect(() => {
    if (showOptions) {
      document.addEventListener('click', handleClickOutside);
    } else {
      document.removeEventListener('click', handleClickOutside);
    }

    return () => {
      document.removeEventListener('click', handleClickOutside);
    };
  }, []);

  // Utility function to convert strings like 'Move to Trash' to 'move-to-trash'
  const formatOption = (option: string) => {
    return option.toLowerCase().replace(/\s+/g, '-');
  };

  // Handle Click Outside
  const handleClickOutside = (event: any) => {
    if (
      optionsRef.current &&
      !optionsRef.current.contains(event.target as Node) &&
      showOptions
    ) {
      setShowOptions && setShowOptions(false);
    }
  };

  return (
    <div
      ref={optionsRef}
      className={`border-lightgray absolute right-[5px] top-[10px] z-30 !w-auto rounded-[6px] border bg-white text-black shadow-[5px_5px_30px_rgba(0,0,0,0.2)] ${className ?? ''}`}
    >
      <ul className="p-2">
        {options.map((option, index) =>
          option ? (
            <li
              key={index}
              className={`cursor-pointer text-nowrap px-4 py-1 hover:${BG_GRADIENT} hover:text-white focus:${BG_GRADIENT} focus:text-white active:${BG_GRADIENT} active:text-white`}
              onClick={(event) =>
                handleClickOptions
                  ? handleClickOptions(event, formatOption(option))
                  : setShowOptions && setShowOptions(false)
              }
            >
              {option}
            </li>
          ) : (
            <></>
          ),
        )}
      </ul>
    </div>
  );
};

export default Options;
