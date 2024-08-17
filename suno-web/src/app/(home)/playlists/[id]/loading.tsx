import SkeletonLoading from '@/components/common/SkeletonLoading';
import { MainWrapper } from '@/components/wrapper';

export default function LoadingPage() {
  return (
    <MainWrapper>
      <SkeletonLoading variant="playlist-details" />
    </MainWrapper>
  );
}
