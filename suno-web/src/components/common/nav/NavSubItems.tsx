import Link from 'next/link';
import NavIcons, { EIconName } from './NavIcons';

interface INavItemsProp {
  name: string;
  path: string;
  icon?: {
    name: EIconName;
    size?: number;
    color?: string;
  };
  onClick?: () => void;
}

export default function NavSubItems({
  name,
  path,
  icon,
  onClick,
}: INavItemsProp) {
  return (
    <Link
      href={path}
      id="custom-nav-hover"
      className="flex items-center relative"
      onClick={onClick}
    >
      {icon && (
        <span className="pr-2">
          <NavIcons name={icon?.name} size={icon?.size} color={icon?.color} />
        </span>
      )}
      <span className="text-[16px] xl:text-[18px] 2xl:text-[20px] font-medium">
        {name}
      </span>
      <hr
        className={`bg-gradient-to-r from-[#E2335E] via-[#3E41F1] to-[#24AFD4]
        absolute p-[1px] w-[30px] border-none -bottom-[4px] rounded-2xl hidden ${icon ? 'left-[40px]' : 'left-[2px]'}
        `}
      />
    </Link>
  );
}
