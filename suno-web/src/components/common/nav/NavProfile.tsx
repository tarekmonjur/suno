'use client';

import NavIcons, { EIconName } from './NavIcons';
import NavSubItems from './NavSubItems';

interface IMobileNavOption {
  isLoggedIn?: boolean;
}

export default function NavProfile() {
  return (
    <div className="w-[auto] h-[auto]">
      <div
        className="bg-gradient-to-r from-[#E2335E] via-[#3E41F1] to-[#24AFD4]
        rounded-full w-[46px] h-[45px] flex items-center justify-center relative group"
      >
        <span id="profile" className="ml-2 cursor-pointer">
          <NavIcons name={EIconName.PROFILE} color="white" />
        </span>

        <div
          className="invisible group-hover:visible top-[45px] left-[-30px] absolute bg-white w-[200px]
              text-[#232323] font-medium flex-col px-5 py-5 space-y-[14px] z-30 rounded-b-lg rounded-tb-lg"
        >
          <span className="absolute top-1 left-[48px] invisible group-hover:visible">
            <NavIcons name={EIconName.TRIANGLE} />
          </span>
          <NavSubItems
            icon={{ name: EIconName.PROFILE }}
            name="Profile"
            path="/profile"
          />
          <NavSubItems
            icon={{ name: EIconName.NOTIFICATION }}
            name="Notification"
            path="/notification"
          />
          <NavSubItems
            icon={{ name: EIconName.PRIVACY }}
            name="Privacy"
            path="/privacy"
          />
          <NavSubItems
            icon={{ name: EIconName.SUBSCRIPTION }}
            name="Subscription"
            path="/subscription"
          />
        </div>
      </div>
    </div>
  );
}
