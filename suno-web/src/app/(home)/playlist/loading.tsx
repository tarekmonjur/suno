import SkeletonLoading from '@/components/common/SkeletonLoading';
import { HomeWrapper } from '@/components/wrapper';

export default function LoadingPage() {
  return (
    <HomeWrapper className="mt-[160px] pb-[30px] xs:h-[calc(100vh-160px)] sm:h-[calc(100vh-160px)] md:h-[calc(100vh-160px)]">
      <SkeletonLoading variant="multiple" />
    </HomeWrapper>
  );
}
