'use client';

import { authAction, useAppDispatch } from '@/store';
import { toast } from 'react-toastify';
import NavIcons, { EIconName } from './NavIcons';
import NavSubItems from './NavSubItems';
import { authSignout } from '@/store/actions';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function NavProfile() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const dispatch = useAppDispatch();

  const handleSingOut = async () => {
    try {
      setIsLoading(true);
      const result = await dispatch(authSignout()).unwrap();
      if (result?.success) {
        toast(result?.message as string);
        dispatch(authAction.reset({ result: true }));
        router.push('/');
      } else {
        toast.error(result?.message as string);
      }
      setIsLoading(false);
    } catch (error) {
      setIsLoading(false);
      const { message } = error as unknown as any;
      toast.error(message as string);
    }
  };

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
          <NavSubItems
            icon={
              isLoading
                ? { name: EIconName.LOADING, size: 6 }
                : { name: EIconName.SIGNOUT }
            }
            name="Sign Out"
            path="#"
            onClick={handleSingOut}
          />
        </div>
      </div>
    </div>
  );
}
