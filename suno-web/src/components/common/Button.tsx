'use client';

import { Loading } from './Loading';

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
      className={`checked:bg w-full rounded-lg bg-gradient-to-r from-[#E2335E] via-[#3E41F1] to-[#24AFD4] py-3 font-bold text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 ${className}`}
    >
      {loading && <Loading type="btn" />}
      {title}
    </button>
  );
}
