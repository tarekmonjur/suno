import React from 'react';
import CreateInput from '@/components/common/CreateInput';
import BottomMusicPlayer from '@/components/common/BottomMusicPlayer';
import MusicSection from '@/components/common/MusicSection';
import SideBar from '@/components/common/SideBar';

const CreateSection = (): React.ReactElement => {
  return (
    <>
      <div className="flex fixed md:fixed left-0 right-0 top-20 md:h-screen md:flex-grow flex-col md:flex-row bg-gray-100 md:max-w-[2100px] min-h-screen">
        <SideBar />

        {/* Main Content */}
        <div className="w-full h-[324px] 2xl:h-[830px] 2x:h-[380px] md:w-[76%] p-4 md:mt-5 overflow-y-auto md:h-[46rem] md:overflow-y-auto 2xl:w-[100%]  max-xl:h-[780px] xl:h-screen xl:overflow-y-auto sm:h-[400px] sm:overflow-y-auto ">
          {/* Create Section */}
          <CreateInput />
          {/* Recent Creations */}
          <div className="mt-6 ">
            {/* <h3 className="text-gray-700 font-semibold">Recent Creation</h3> */}
            <div className="mt-4 space-y-4">
              <MusicSection />
              {/* Repeat the above div for more recent creations */}
            </div>
          </div>

          <div className="overflow-y max-h-screen">
            <div className="mt-6">
              <h3 className="text-gray-700 font-semibold">Recent Creation</h3>
              <div className="mt-4 space-y-4">
                <MusicSection />
                {/* Repeat the above div for more recent creations */}
              </div>
            </div>
            <div className="mt-6 ">
              {/* <h3 className="text-gray-700 font-semibold">Recent Creation</h3> */}
              <div className="mt-4 space-y-4">
                <MusicSection />
                {/* Repeat the above div for more recent creations */}
              </div>
            </div>
            <div className="mt-6 ">
              {/* <h3 className="text-gray-700 font-semibold">Recent Creation</h3> */}
              <div className="mt-4 space-y-4">
                <MusicSection />
                {/* Repeat the above div for more recent creations */}
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Bottom Player */}
      <BottomMusicPlayer />
    </>
  );
};

export default CreateSection;
