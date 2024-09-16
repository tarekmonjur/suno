'use client';

import { useEffect, useRef, useState } from 'react';
import TooltipWrapper from '@/components/ui/tooltip';
import { Share, ShareIcon } from '@/components/common';

interface IShareButton {
  url: string;
  title?: string;
  description?: string;
  showText?: boolean;
  className?: string;
  contentClass?: string;
  buttonClass?: string;
}

export const ShareButton = ({
  url,
  title,
  description,
  showText = true,
  className,
  contentClass,
  buttonClass,
}: IShareButton) => {
  const [shareToggle, setShareToggle] = useState(false);
  const shareRef = useRef<HTMLButtonElement>(null);

  // Handle Click Outside
  const handleClickOutside = (event: any) => {
    if (
      shareRef.current &&
      !shareRef.current.contains(event.target as Node) &&
      shareToggle
    ) {
      setShareToggle(false);
    }
  };

  // Add event listener for click outside options
  useEffect(() => {
    if (shareToggle) {
      document.addEventListener('click', handleClickOutside);
    } else {
      document.removeEventListener('click', handleClickOutside);
    }

    return () => {
      document.removeEventListener('click', handleClickOutside);
    };
  }, [shareToggle]);

  return (
    <button
      ref={shareRef}
      className={className ? className : 'absolute left-0 top-0 p-4'}
      onClick={() => setShareToggle(!shareToggle)}
    >
      <TooltipWrapper
        open={shareToggle}
        className={contentClass}
        content={<Share url={url} title={title} description={description} />}
      >
        <div
          className={`flex w-full items-center text-center text-xl font-normal text-white ${buttonClass}`}
        >
          <ShareIcon />
          {showText && <span>Share</span>}
        </div>
      </TooltipWrapper>
    </button>
  );
};
