'use client';

import {
  HomeIcon,
  CreateIcon,
  LibraryIcon,
  ExploreIcon,
  TriangleIcon,
  ProfileIcon,
  NotificationIcon,
  PrivacyIcon,
  SubscriptionIcon,
  SignOutIcon,
  LoadingIcon,
  CreateMusicIcon,
} from '@/components/common/Icons';

export enum EIconName {
  HOME = 'home',
  CREATE = 'create',
  LIBRARY = 'library',
  SONG = 'song',
  EXPLORE = 'explore',
  TRIANGLE = 'triangle',
  PROFILE = 'profile',
  NOTIFICATION = 'notification',
  PRIVACY = 'privacy',
  SUBSCRIPTION = 'subscription',
  SIGNOUT = 'singout',
  LOADING = 'loading',
}

export default function NavIcons({
  name,
  color,
  size,
  active = false,
}: {
  name: EIconName;
  color?: string;
  size?: number;
  active?: boolean;
}) {
  switch (name) {
    case 'home':
      return <HomeIcon gradient={active} color={color} size={size} />;
    case 'create':
      return <CreateIcon gradient={active} color={color} size={size} />;
    case 'library':
      return <LibraryIcon gradient={active} color={color} size={size} />;
    case 'song':
      return (
        <CreateMusicIcon color={color ?? 'black'} height={size} width={size} />
      );
    case 'explore':
      return <ExploreIcon gradient={active} color={color} size={size} />;
    case 'triangle':
      return <TriangleIcon />;
    case 'profile':
      return <ProfileIcon color={color} size={size} />;
    case 'notification':
      return <NotificationIcon color={color} size={size} />;
    case 'privacy':
      return <PrivacyIcon color={color} size={size} />;
    case 'subscription':
      return <SubscriptionIcon color={color} size={size} />;
    case 'singout':
      return <SignOutIcon color={color} size={size} />;
    case 'loading':
      return <LoadingIcon size={size} />;
  }
}
