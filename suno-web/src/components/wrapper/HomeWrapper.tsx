'use client';

import { useEffect } from 'react';
import { IWrapperProps } from './type';

export function HomeWrapper({ children, className }: IWrapperProps) {
  useEffect(() => {
    if (window.innerWidth < 770 && document.getElementById('body')) {
      const doc = document.getElementById('body') as unknown as any;
      doc.style.backgroundColor = '#f5f5f5';
    }
  }, []);

  return (
    <div className="flex min-h-[100vh] w-full justify-center gap-2 bg-[#F5F5F5]">
      <div
        className={`mt-[90px] flex h-full flex-col pb-20 xs:ml-3 xs:mr-3 xs:w-[380px] sm:w-[480px] md:w-[768px] lg:w-[80%] xl:w-[80%] 2xl:w-[1440px] ${className}`}
      >
        {children}
      </div>
    </div>
  );
}
