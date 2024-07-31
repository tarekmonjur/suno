'use client';
import React, { useState } from 'react';
import { SettingsSideBar } from '@/components/common/sidebar';
import Footer from '@/components/common/BottomMusicPlayer';
import { SortByIcon } from '@/components/common/Icons';
import { MainWrapper, MainContainerWrapper } from '@/components/wrapper';
import SongCard from '@/components/song/songs';
import OwnProfileBanner from '@/components/widgets/OwnProfileBanner';

const OwnProfile: React.FC = () => {
  // Profile Data..
  const [profileData, setProfileData] = useState({
    name: 'Daniel Gregor Laure',
    description:
      'A music enthusiast and songwriter blending rock and electronic genres',
    profileImage: '/assets/img/person.png',
  });

  return (
    <>
      <MainWrapper>
        <SettingsSideBar />

        <MainContainerWrapper withBanner>
          <OwnProfileBanner data={profileData} setData={setProfileData} />
          {/* content */}
          <div
            className="scroll-vertical overflow-y-auto md:ml-[2rem]"
            style={{ maxHeight: `calc(100vh - 90px - 260px - 90px)` }}
          >
            <div className="ml-[2rem] xs:ml-[0.5rem] sm:ml-[0.5rem] md:ml-[0.5rem] w-[95%]">
              <div className="flex justify-between mt-8 mb-3">
                <h3 className="font-medium text-3xl">Songs</h3>
                <div className="text-base text-gray-500 font-poppins flex items-center space-x-2">
                  <span>
                    <SortByIcon />
                  </span>
                  <span>Sort By</span>
                  <select className="p-2 border border-gray-300 rounded-lg">
                    <option>Latest</option>
                    <option>Most Popular</option>
                    <option>Favourites</option>
                    <option>Name (A-Z)</option>
                  </select>
                </div>
              </div>

              <SongCard variant="profile" />
              <SongCard variant="profile" />
              <SongCard variant="profile" />
              <SongCard variant="profile" />
              <SongCard variant="profile" />
              <SongCard variant="profile" />
              <SongCard variant="profile" />
              <SongCard variant="profile" />
              <SongCard variant="profile" />
              <SongCard variant="profile" />
            </div>
          </div>
        </MainContainerWrapper>
        <Footer />
      </MainWrapper>
    </>
  );
};

export default OwnProfile;
