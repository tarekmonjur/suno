import { BG_GRADIENT } from '@/shared/const';
import { Share } from '@/components/common/Share';

export default function ShareBox({ url }: { url: string }) {
  return (
    <div
      className={`fixed right-0 top-1/2 z-20 -translate-y-1/2 transform rounded-l px-2 py-2 font-bold text-white md:px-4 ${BG_GRADIENT}`}
    >
      <Share className="flex-col" url={url} />
    </div>
  );
}
