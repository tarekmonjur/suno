'use client';
import { useEffect, useState } from 'react';
import SearchWithSortby from '@/components/common/SearchWithSortby';
import SkeletonLoading from '@/components/common/SkeletonLoading';
import FollowersCard from '@/components/followers/Card';
import { MainContainerWrapper, ScrollWrapper } from '@/components/wrapper';
import { useGetFollowersQuery } from '@/store';

const Followers = () => {
  const { data, isLoading } = useGetFollowersQuery({});
  const [followers, setFollowers] = useState([]);

  // Filtered playlist data based on the search term
  // #region Search Filter
  // Handle Search and filter
  const handleSearchFilter = (filter: any) => {
    const result = data?.filter((item: any) =>
      item.displayName
        .toLowerCase()
        .includes((filter?.search ?? '').toLowerCase()),
    );
    setFollowers(result ?? ([] as any));
  };

  const [isClient, setIsClient] = useState(false);
  useEffect(() => {
    setIsClient(true);
    setFollowers(data ?? ([] as any));
  }, [data]);

  return (
    <MainContainerWrapper>
      <SearchWithSortby variant="default" onFilter={handleSearchFilter} />

      {isClient && !isLoading ? (
        <ScrollWrapper variant="following">
          {followers?.map((item: any) => (
            <FollowersCard key={item?.uid} data={item} />
          ))}
        </ScrollWrapper>
      ) : (
        <SkeletonLoading variant="multiple" />
      )}
    </MainContainerWrapper>
  );
};

export default Followers;
