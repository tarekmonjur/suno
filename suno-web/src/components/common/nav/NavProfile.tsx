'use client';

import { authAction, useAppDispatch } from '@/store';
import { toast } from 'react-toastify';
import NavIcons, { EIconName } from './NavIcons';
import NavSubItems from './NavSubItems';
import { authSignout } from '@/store/actions';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { IAuthUser } from '@/shared/types';

export default function NavProfile({ user }: { user: IAuthUser }) {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);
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
    <div className="h-[auto] w-[auto]">
      <div className="group relative flex h-[45px] w-[46px] items-center justify-center rounded-full bg-gradient-to-r from-[#E2335E] via-[#3E41F1] to-[#24AFD4]">
        {!isError && user?.photoUrl ? (
          <span id="profile" className="cursor-pointer">
            <img
              className="h-[45px] w-[46px] rounded-full"
              src={user?.photoUrl}
              alt={user?.displayName}
              loading="lazy"
              onError={() => setIsError(true)}
            />
          </span>
        ) : (
          <span id="profile" className="ml-2 cursor-pointer">
            <NavIcons name={EIconName.PROFILE} color="white" />
          </span>
        )}

        <div className="rounded-tb-lg invisible absolute left-[-30px] top-[45px] z-30 w-[200px] flex-col space-y-[14px] rounded-b-lg bg-white px-5 py-5 font-medium text-[#232323] group-hover:visible">
          <span className="invisible absolute left-[48px] top-1 group-hover:visible">
            <NavIcons name={EIconName.TRIANGLE} />
          </span>
          <NavSubItems
            icon={{ name: EIconName.PROFILE }}
            name="Profile"
            path="/me"
          />
          {/* <NavSubItems
            icon={{ name: EIconName.NOTIFICATION }}
            name="Notification"
            path="/notification"
          /> */}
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
