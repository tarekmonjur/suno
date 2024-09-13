'use client';

import {
  FacebookShareButton,
  FacebookIcon,
  FacebookMessengerShareButton,
  FacebookMessengerIcon,
  WhatsappShareButton,
  WhatsappIcon,
  RedditShareButton,
  RedditIcon,
  InstapaperShareButton,
  InstapaperIcon,
  TelegramShareButton,
  TelegramIcon,
  // LinkedinShareButton,
  // LinkedinIcon,
  // PinterestShareButton,
  // PinterestIcon,
  TwitterShareButton,
  TwitterIcon,
} from 'react-share';

interface IShare {
  url: string;
  title?: string;
  description?: string;
  className?: string;
}

export function Share({ url, title, description, className }: IShare) {
  url = process.env.NEXT_PUBLIC_API_URL + url;
  return (
    <div className={`flex gap-2 ${className}`}>
      <FacebookShareButton url={url}>
        <FacebookIcon size={32} round={true} />
      </FacebookShareButton>
      <FacebookMessengerShareButton appId="" url={url}>
        <FacebookMessengerIcon size={32} round={true} />
      </FacebookMessengerShareButton>
      <InstapaperShareButton title={title} description={description} url={url}>
        <InstapaperIcon size={32} round={true} />
      </InstapaperShareButton>
      <TelegramShareButton title={title} url={url}>
        <TelegramIcon size={32} round={true} />
      </TelegramShareButton>
      <WhatsappShareButton title={title} url={url}>
        <WhatsappIcon size={32} round={true} />
      </WhatsappShareButton>
      {/* <LinkedinShareButton title={title} summary={description} url={url}>
        <LinkedinIcon size={32} round={true} />
      </LinkedinShareButton> */}
      <RedditShareButton title={title} url={url}>
        <RedditIcon size={32} round={true} />
      </RedditShareButton>
      <TwitterShareButton title={title} url={url}>
        <TwitterIcon size={32} round={true} />
      </TwitterShareButton>
      {/* <PinterestShareButton
        media={title || ''}
        description={description}
        url={url}
      >
        <PinterestIcon size={32} round={true} />
      </PinterestShareButton> */}
    </div>
  );
}
