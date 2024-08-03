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
        className="text-white bg-gradient-to-r from-[#E2335E] via-[#3E41F1] to-[#24AFD4] max-w-[100px] min-w-[85px] xl:min-w-[100px] rounded-[5px] text-center font-medium text-lg p-2"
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
    <div className={`w-[auto] flex items-center justify-center relative group`}>
      <Link
        id="custom-nav-hover"
        href={path || '/'}
        className="flex justify-between gap-2 text-white  rounded-[5px] text-center font-medium"
      >
        <span className="m-[auto]">
          {icon && <NavIcons name={icon} active={isActive} />}
        </span>
        <span className="relative">
          <span
            className={`${activeClass} font-medium xl:text-[20px] 2xl:text-[22px] lg:text-[18px] ${className}`}
          >
            {name || 'Home'}
          </span>
          {icon !== EIconName.LIBRARY && (
            <hr
              className={`${isActive ? 'visible' : 'invisible'} group-hover:visible bg-gradient-to-r from-[#E2335E] via-[#3E41F1] to-[#24AFD4] absolute p-[1px] w-[30px] border-none -bottom-[4px] left-[2px] rounded-2xl`}
            />
          )}
        </span>
      </Link>

      {icon === EIconName.LIBRARY && (
        <>
          <span
            className="invisible group-hover:visible top-[34px] left-[-30px] absolute bg-white w-[181px]
              text-[#232323] font-medium flex-col px-5 py-5 space-y-[14px] z-30 rounded-b-lg rounded-tb-lg"
          >
            <span
              className={`absolute top-1 left-[50%] invisible group-hover:visible`}
            >
              <NavIcons name={EIconName.TRIANGLE} />
            </span>
            <NavSubItems name="Songs" path="/songs" />
            <NavSubItems name="Playlist" path="/playlist" />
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
    <div className={`w-[auto] flex items-center justify-center relative group`}>
      <Link
        href={path || '/'}
        onClick={onClick}
        className={`flex justify-between gap-2 text-center font-medium ${activeClass}`}
      >
        <span className="m-[auto]">
          {icon && <NavIcons name={icon} size={40} color={isActive ? 'white': undefined} />}
        </span>
        <span className="relative">
          <span
            className={`text-4xl font-normal`}
          >
            {name || 'Home'}
          </span>
          {!isActive && (
            <hr
              className={`invisible group-hover:visible bg-gradient-to-r from-[#E2335E] via-[#3E41F1] to-[#24AFD4] absolute p-[2px] w-[50px] border-none -bottom-[4px] left-[2px] rounded-2xl`}
            />
          )}
        </span>
      </Link>
    </div>
  );
}
