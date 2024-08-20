'use client';
import React, { useState, useEffect } from 'react';
import { MainContainerWrapper } from '@/components/wrapper';
import SongCard from '@/components/song/songs';
import { useGetPublicProfileQuery, currentTrackSelector } from '@/store';
import SkeletonLoading from '@/components/common/SkeletonLoading';
import PublicProfileBanner from '@/components/profile/PublicProfileBanner';
import { useSelector } from 'react-redux';
import EmptyProfile from '@/components/profile/EmptyProfile';
import ProfileFilters from '@/components/profile/ProfileFilters';

const PublicProfile: React.FC<{ params: { user_name: string } }> = ({
  params,
}) => {
  const userName = params?.user_name;
  const { data, isLoading } = useGetPublicProfileQuery({ userName });
  const currentTrack = useSelector(currentTrackSelector);
  // Profile Data..
  const [profileData, setProfileData] = useState({
    displayName: '',
    description: '',
    photoUrl: '',
    songs: [],
  });
  const [profileSongs, setProfileSongs] = useState<any[]>([]);

  const [isClient, setIsClient] = useState(false);
  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    if (data) {
      setProfileData(data as any);
      setProfileSongs(data?.songs);
    }
  }, [data]);

  if (isClient && isLoading) {
    return (
      <MainContainerWrapper className="md:min-w-[100%]" withBanner>
        <SkeletonLoading />
      </MainContainerWrapper>
    );
  } else {
    return (
      <MainContainerWrapper
        className="sm:min-h-auto bg-[#F5F5F5] md:min-w-[100%]"
        withBanner
      >
        <PublicProfileBanner data={profileData} />
        {/* content */}

        {profileData?.songs && profileData?.songs.length ? (
          <div
            className="xl:scroll-vertical bg-white px-8 pb-4 xs:overflow-y-hidden xs:px-4 sm:px-4 md:m-auto md:w-[80%] md:overflow-y-auto"
            style={{
              maxHeight: `calc(100vh - 90px - ${currentTrack ? '260px' : '170px'} - 90px)`,
            }}
          >
            <div className="w-[95%] xs:ml-[0.5rem] sm:ml-[0.5rem] md:ml-[0.5rem]">
              <div className="mb-3 mt-8 flex justify-between">
                <h3 className="text-3xl font-medium">Songs</h3>
                <ProfileFilters data={profileSongs} setData={setProfileSongs} />
              </div>
              <div className="xs:w-[100%] sm:w-[100%]">
                {!isLoading ? (
                  profileSongs?.map((song, index) => (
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
          </div>
        ) : (
          <EmptyProfile />
        )}
      </MainContainerWrapper>
    );
  }
};

export default PublicProfile;
