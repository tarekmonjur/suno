import SkeletonLoading from '@/components/common/SkeletonLoading';
import { HomeWrapper } from '@/components/wrapper';

export default function LoadingPage() {
  return (
    <HomeWrapper className="xs:h-[calc(100vh-100px)] sm:h-[calc(100vh-100px)] md:h-[calc(100vh-100px)]">
      <SkeletonLoading variant="multiple" />
      <SkeletonLoading variant="multiple" />
    </HomeWrapper>
  );
}
