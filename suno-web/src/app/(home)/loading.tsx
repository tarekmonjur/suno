import { Loading } from '@/components/common';
import { HomeWrapper } from '@/components/wrapper';

export default function LoadingPage() {
  return (
    <>
      <HomeWrapper className="xs:h-[calc(100vh-100px)] sm:h-[calc(100vh-100px)] md:h-[calc(100vh-100px)]">
        <div className="flex justify-center m-auto">
          <Loading size={8} />
          <h1 className="text-2xl">Loading...</h1>
        </div>
      </HomeWrapper>
    </>
  );
}
