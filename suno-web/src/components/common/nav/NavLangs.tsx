import Image from 'next/image';
import ukFlagPic from '@/public/img/uk-flag.png';

export default function NavLangs() {
  return (
    <div className="text-black rounded flex justify-center items-center py-2 px-4 2xl:px-2 w-[auto] h-[auto] shadow-[inset_0px_2px_4px_0px_rgba(0,0,0,0.3)] lg:shadow-[inset_0px_3px_6px_0px_rgba(0,0,0,0.3)]">
      <Image src={ukFlagPic} className="w-6 h-6 rounded-full" alt="Flag" />
      <select
        name="Lang"
        className="bg-transparent pb-[1px] outline-none font-medium text-[12px] w-[40px]"
      >
        <option value="EN">EN</option>
        <option value="ESP">ESP</option>
      </select>
    </div>
  );
}
