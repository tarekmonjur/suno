import { Share } from '@/components/common/Share';

export default function ShareBox({ url }: { url: string }) {
  return (
    <div
      className={`fixed right-0 top-1/2 z-20 -translate-y-1/2 transform rounded-l bg-gradient-to-b from-[#E2335E] via-[#3E41F1] to-[#24AFD4] px-2 py-2 font-bold text-white md:px-4`}
    >
      <Share className="flex-col" url={url} />
    </div>
  );
}
