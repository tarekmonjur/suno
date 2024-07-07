'use client';

import { FirebaseClient } from '@/lib/firebase/firebaseClient';
import { EAuthAction } from '@/shared/types';
import { useAppDispatch } from '@/store';
import { authProviderSignin, authProviderSignup } from '@/store/actions';
import { useState } from 'react';

export function GoogleAuth({ authAction }: { authAction: EAuthAction }) {
  console.log(authAction);
  const dispatch = useAppDispatch();
  const [loading, setLoading] = useState(false);

  const buttonText = authAction == EAuthAction.SIGNUP ? 'SignUp' : 'SignIn';

  const handleGoogleAuth = async () => {
    try {
      const result = await FirebaseClient.signInWithGooglePopup();
      console.log('result', result);
      const idToken = await result.user.getIdToken();
      if (idToken) {
        console.log('idToken', idToken);
        if (authAction == EAuthAction.SIGNIN) {
          await dispatch(authProviderSignin(idToken as string));
        }
        if (authAction == EAuthAction.SIGNUP) {
          dispatch(authProviderSignup(idToken));
        }
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <>
      <div className="border-2 hover:border-indigo-500 rounded-lg mt-6 w-full flex justify-center font-medium max-w-[400px] max-h-12 min-w-full text-[#232323]">
        <button className="flex items-center" onClick={handleGoogleAuth}>
          <p>{buttonText} with Google</p>

          <img
            className="w-9 h-9"
            src="https://res.cloudinary.com/eitlo-ali/image/upload/v1719760927/khdiqbwznoqew3wgth6c.webp"
            alt="Google login"
          />
        </button>
      </div>
    </>
  );
}
