'use client';
import React, { useState, useEffect } from 'react';
import { SortByIcon } from '@/components/common/Icons';
import { MainContainerWrapper } from '@/components/wrapper';
import SongCard from '@/components/song/songs';
import { useGetPublicProfileQuery } from '@/store';
import SkeletonLoading from '@/components/common/SkeletonLoading';
import PublicProfileBanner from '@/components/profile/PublicProfileBanner';

const PublicProfile: React.FC<{ params: { user_name: string } }> = ({
  params,
}) => {
  const userName = params?.user_name;
  const { data, isLoading } = useGetPublicProfileQuery({ userName });
  // Profile Data..
  const [profileData, setProfileData] = useState({
    displayName: '',
    description: '',
    photoUrl: '',
    songs: [],
  });

  const [isClient, setIsClient] = useState(false);
  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    if (data) {
      setProfileData(data as any);
    }
  }, [data]);

  if (isClient && isLoading) {
    return (
      <MainContainerWrapper withBanner>
        <SkeletonLoading />
      </MainContainerWrapper>
    );
  } else {
    return (
      <MainContainerWrapper withBanner>
        <PublicProfileBanner data={profileData} />
        {/* content */}
        <div
          className="scroll-vertical overflow-y-auto md:ml-[2rem]"
          style={{ maxHeight: `calc(100vh - 90px - 260px - 90px)` }}
        >
          <div className="ml-[2rem] w-[95%] xs:ml-[0.5rem] sm:ml-[0.5rem] md:ml-[0.5rem]">
            <div className="mb-3 mt-8 flex justify-between">
              <h3 className="text-3xl font-medium">Songs</h3>
              <div className="font-poppins flex items-center space-x-2 text-base text-gray-500">
                <span>
                  <SortByIcon />
                </span>
                <span>Sort By</span>
                <select className="rounded-lg border border-gray-300 p-2">
                  <option>Latest</option>
                  <option>Popular</option>
                </select>
              </div>
            </div>

            {profileData.songs && profileData.songs.length > 0 ? (
              profileData.songs.map((song, index) => (
                <SongCard
                  key={index}
                  variant="profile"
                  data={song}
                  link="/song"
                  isEdit
                />
              ))
            ) : (
              <SkeletonLoading variant="song" />
            )}
          </div>
        </div>
      </MainContainerWrapper>
    );
  }
};

export default PublicProfile;
