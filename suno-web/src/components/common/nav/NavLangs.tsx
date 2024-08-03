import Image from 'next/image';
import ukFlagPic from '@/public/img/uk-flag.png';

export default function NavLangs() {
  return (
    <div className="flex h-[auto] w-[auto] items-center justify-center rounded px-4 py-2 text-black shadow-[inset_0px_2px_4px_0px_rgba(0,0,0,0.3)] lg:shadow-[inset_0px_3px_6px_0px_rgba(0,0,0,0.3)] 2xl:px-2">
      <Image src={ukFlagPic} className="h-6 w-6 rounded-full" alt="Flag" />
      <select
        name="Lang"
        className="w-[40px] bg-transparent pb-[1px] text-[12px] font-medium outline-none"
      >
        <option value="EN">EN</option>
        <option value="ESP">ESP</option>
      </select>
    </div>
  );
}
