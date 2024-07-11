'use client';

import { useState } from 'react';
import { IoEyeSharp, IoEyeOff } from 'react-icons/io5';

export function EyeMaskButton({
  eyeOff = true,
  onChange,
}: {
  eyeOff?: boolean;
  onChange?: (show: boolean) => void;
}) {
  const [show, setShow] = useState(eyeOff);
  return (
    <button className="bg-red-200 h-0 absolute right-0 top-3">
      {!show ? (
        <IoEyeSharp
          className="bottom-10 mr-2"
          color="black"
          size={30}
          type="button"
          onClick={(e) => {
            e.preventDefault();
            setShow(true);
            onChange && onChange(true);
          }}
        />
      ) : (
        <IoEyeOff
          className="bottom-10 mr-2"
          color="black"
          size={30}
          type="button"
          onClick={(e) => {
            e.preventDefault();
            setShow(false);
            onChange && onChange(false);
          }}
        />
      )}
    </button>
  );
}
