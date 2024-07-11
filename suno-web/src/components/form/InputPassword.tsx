'use client';

import { useState } from 'react';
import React, { forwardRef } from 'react';
import { Input, IInput } from './Input';
import { EyeMaskButton } from '@/components/common';

function InputComponent(props: IInput, ref: any) {
  const [secure, setSecure] = useState(true);
  return (
    <div className="relative">
      <Input type={secure ? 'password' : 'text'} ref={ref} {...props} />
      <EyeMaskButton
        eyeOff={secure}
        onChange={(eyeOff) => {
          setSecure(eyeOff);
        }}
      />
    </div>
  );
}

export const InputPassword = forwardRef(InputComponent);
