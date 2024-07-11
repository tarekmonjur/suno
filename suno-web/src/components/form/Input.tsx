'use client';

import { forwardRef, useId, ReactNode } from 'react';
export interface IInput {
  name?: string;
  label?: string;
  type?: string;
  className?: string;
  placeholder?: string;
  error?: string;
  children?: ReactNode;
  onChange?: () => void;
  onBlur?: () => void;
  onFocus?: () => void;
}
function InputComponent(
  {
    label,
    type = 'text',
    className = '',
    placeholder = '',
    name = '',
    error,
    onChange,
    onBlur,
    onFocus,
    children,
    ...props
  }: IInput,
  ref: any,
) {
  const id = useId();
  return (
    <div>
      {label && (
        <label htmlFor={id}>
          <input
            placeholder={placeholder}
            type={type}
            name={name}
            className={error ? `${className} border-red-700` : className}
            ref={ref}
            id={id}
            onChange={onChange}
            onBlur={onBlur}
            onFocus={onFocus}
            {...props}
          />
          <span className="border-red-700 text-sm">{error}</span>
        </label>
      )}

      {!label ? (
        <>
          <input
            placeholder={placeholder}
            type={type}
            className={`w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 max-h-50px ${className} ${error && 'border-red-700'}`}
            ref={ref}
            id={id}
            onChange={onChange}
            onBlur={onBlur}
            onFocus={onFocus}
            {...props}
            name={name}
          />
          <span className="text-red-700 text-sm">{error}</span>
          {children}
        </>
      ) : (
        ''
      )}
    </div>
  );
}

export const Input = forwardRef(InputComponent);
