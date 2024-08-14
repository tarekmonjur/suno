'use client';
import React, { useEffect, useRef } from 'react';

interface IOptionsProps {
  showOptions?: boolean;
  setShowOptions?: React.Dispatch<React.SetStateAction<boolean>>;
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
      document.addEventListener('mousedown', handleClickOutside);
    } else {
      document.removeEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showOptions]);

  // Utility function to convert strings like 'Move to Trash' to 'move-to-trash'
  const formatOption = (option: string) => {
    return option.toLowerCase().replace(/\s+/g, '-');
  };

  // Handle Click Outside
  const handleClickOutside = (event: MouseEvent) => {
    if (
      optionsRef.current &&
      !optionsRef.current.contains(event.target as Node)
    ) {
      setShowOptions && setShowOptions(false);
    }
  };

  return (
    <div
      ref={optionsRef}
      className={`border-lightgray absolute right-[5px] top-[10px] z-10 w-[220px] rounded-[6px] border bg-white text-black shadow-[5px_5px_30px_rgba(0,0,0,0.2)] ${className ?? ''}`}
    >
      <ul className="p-2">
        {options.map((option, index) => (
          <li
            key={index}
            className="cursor-pointer p-2 hover:bg-gray-100"
            onClick={(event) =>
              handleClickOptions
                ? handleClickOptions(event, formatOption(option))
                : setShowOptions && setShowOptions(false)
            }
          >
            {option}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Options;
