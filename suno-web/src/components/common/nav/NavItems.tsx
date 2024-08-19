'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import NavSubItems from './NavSubItems';
import NavIcons, { EIconName } from './NavIcons';

interface INavItemsProp {
  name: string;
  icon?: EIconName;
  path: string;
  className?: string;
  onClick?: () => void;
  isLoggedIn?: boolean;
}

interface INavItemProp {
  name?: string;
  path?: string;
}

export function NavItemSignUp({
  name = 'Sign Up',
  path = 'signup',
}: INavItemProp) {
  return (
    <div className="flex justify-between">
      <Link
        href={path}
        className="min-w-[85px] max-w-[100px] rounded-[5px] bg-gradient-to-r from-[#E2335E] via-[#3E41F1] to-[#24AFD4] p-2 text-center text-lg font-medium text-white xl:min-w-[100px]"
      >
        {name}
      </Link>
    </div>
  );
}

export default function NavItems({
  icon,
  name,
  path,
  className = 'xs:text-4xl sm:text-4xl md:text-4xl',
  isLoggedIn = false,
}: INavItemsProp) {
  const currentPath = usePathname();
  let activeClass = 'text-black';
  let isActive = false;
  if (
    currentPath === path ||
    (EIconName.LIBRARY === icon &&
      ['/songs', '/playlist', '/following', '/followers'].includes(currentPath))
  ) {
    isActive = true;
    activeClass =
      'bg-gradient-to-r bg-clip-text text-transparent from-[#E2335E] via-[#3E41F1] to-[#24AFD4]';
  }

  return (
    <div className={`group relative flex w-[auto] items-center justify-center`}>
      <Link
        id="custom-nav-hover"
        href={path || '/'}
        className="flex justify-between gap-2 rounded-[5px] text-center font-medium text-white"
      >
        <span className="m-[auto]">
          {icon && <NavIcons name={icon} active={isActive} />}
        </span>
        <span className="relative">
          <span
            className={`${activeClass} font-medium lg:text-[18px] xl:text-[20px] 2xl:text-[22px] ${className}`}
          >
            {name || 'Home'}
          </span>
          {icon !== EIconName.LIBRARY && (
            <hr
              className={`${isActive ? 'visible' : 'invisible'} absolute -bottom-[4px] left-[2px] w-[30px] rounded-2xl border-none bg-gradient-to-r from-[#E2335E] via-[#3E41F1] to-[#24AFD4] p-[1px] group-hover:visible`}
            />
          )}
        </span>
      </Link>

      {icon === EIconName.LIBRARY && (
        <>
          <span className="rounded-tb-lg invisible absolute left-[-30px] top-[34px] z-30 w-[181px] flex-col space-y-[14px] rounded-b-lg bg-white px-5 py-5 font-medium text-[#232323] group-hover:visible">
            <span
              className={`invisible absolute left-[50%] top-1 group-hover:visible`}
            >
              <NavIcons name={EIconName.TRIANGLE} />
            </span>
            <NavSubItems name="Songs" path={isLoggedIn ? '/songs' : '/song'} />
            <NavSubItems
              name="Playlists"
              path={isLoggedIn ? '/playlists' : '/playlist'}
            />
            <NavSubItems name="Following" path="/following" />
            <NavSubItems name="followers" path="/followers" />
          </span>
        </>
      )}
    </div>
  );
}

export function MobileNavItems({ icon, name, path, onClick }: INavItemsProp) {
  const currentPath = usePathname();
  let activeClass = 'text-black';
  let isActive = false;
  if (
    currentPath === path ||
    (EIconName.LIBRARY === icon && currentPath === '/playlist')
  ) {
    isActive = true;
    activeClass =
      'text-white bg-gradient-to-r from-[#E2335E] via-[#3E41F1] to-[#24AFD4] rounded-[5px] px-8 py-4';
  }

  return (
    <div className={`group relative flex w-[auto] items-center justify-center`}>
      <Link
        href={path || '/'}
        onClick={onClick}
        className={`flex justify-between gap-2 text-center font-medium ${activeClass}`}
      >
        <span className="m-[auto]">
          {icon && (
            <NavIcons
              name={icon}
              size={40}
              color={isActive ? 'white' : undefined}
            />
          )}
        </span>
        <span className="relative">
          <span className={`text-4xl font-normal`}>{name || 'Home'}</span>
          {!isActive && (
            <hr
              className={`invisible absolute -bottom-[4px] left-[2px] w-[50px] rounded-2xl border-none bg-gradient-to-r from-[#E2335E] via-[#3E41F1] to-[#24AFD4] p-[2px] group-hover:visible`}
            />
          )}
        </span>
      </Link>
    </div>
  );
}
