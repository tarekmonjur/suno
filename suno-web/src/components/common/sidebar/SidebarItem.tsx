'use client';

import { usePathname } from 'next/navigation';
import Link from 'next/link';

interface ISidebarItemProp {
  name: string;
  path: string;
  className?: string;
}

export function SidebarItem({ name, path }: ISidebarItemProp) {
  const currentPath = '/' + usePathname().split('/')[1];
  let activeClass = 'text-black';
  if (currentPath === path || (currentPath === '/song' && path === '/songs')) {
    activeClass =
      'text-white bg-gradient-to-r from-[#E2335E] via-[#3E41F1] to-[#24AFD4] rounded';
  }
  return (
    <li>
      <Link
        href={path}
        className={`${activeClass} flex items-center rounded py-2 pl-6 xs:p-3 sm:p-3 sm:text-sm md:pl-3 xl:text-lg 2xl:text-xl`}
      >
        {name}
      </Link>
    </li>
  );
}
