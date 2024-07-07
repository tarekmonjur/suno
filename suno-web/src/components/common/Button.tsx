'use client';

import { Loading } from "./Loading";

export interface IButton {
  type?: 'submit' | 'reset' | 'button';
  loading?: boolean;
  title?: string;
  className?: string;
  disabled?: boolean;
  onClick?: () => void;
  onSubmit?: () => void;
}

export function Button({
  type = 'button',
  loading = false,
  title = 'Submit',
  className = '',
  disabled = false,
  onClick,
  onSubmit,
}: IButton) {
  return (
    <button
        type={type}
        disabled={disabled}
        onClick={onClick}
        onSubmit={onSubmit}
        className={`w-full py-3 bg-gradient-to-r from-[#E2335E] via-[#3E41F1] to-[#24AFD4] text-white font-bold rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 checked:bg ${className}`}
      >
        {loading && <Loading type="btn" />}
        {title}
    </button>
  );
}