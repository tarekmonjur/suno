import {
  ReactElement,
  JSXElementConstructor,
  ReactNode,
  ReactPortal,
  AwaitedReactNode,
} from 'react';

export interface IWrapperProps {
  children:
    | string
    | number
    | bigint
    | boolean
    | ReactElement<any, string | JSXElementConstructor<any>>
    | Iterable<ReactNode>
    | ReactPortal
    | Promise<AwaitedReactNode>
    | null
    | undefined;
  className?: string;
  isSearchable?: boolean;
  isCreateSong?: boolean;
  variant?:
    | 'playlist'
    | 'playlists'
    | 'songs'
    | 'song'
    | 'following'
    | 'with-banner'
    | 'search'
    | 'create'
    | 'subscription';
  withBanner?: boolean;
}
