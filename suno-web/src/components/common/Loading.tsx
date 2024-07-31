'use client';

import { LoadingIcon } from './Icons';

export interface ILoading {
  type?: 'btn' | 'div';
  size?: number;
}

export function Loading({ type = 'div', size = 6 }: ILoading) {
  size = size ?? 6;
  return (
    <>
      &nbsp;
      {type == 'btn' ? (
        <span className="text-center">
          <span role="status">
            <LoadingIcon size={size} />
            <span className="sr-only">Loading...</span>
          </span>
        </span>
      ) : (
        <div className="text-center">
          <div role="status" className={`w-${size} h-${size}`}>
            <LoadingIcon size={size} />
            <span className="sr-only">Loading...</span>
          </div>
        </div>
      )}
      &nbsp;
    </>
  );
}
