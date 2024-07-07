'use client';

import { FirebaseClient } from '@/lib/firebase/firebaseClient';
import { EAuthAction } from '@/shared/types';
import { useAppDispatch } from '@/store';
import { authProviderSignin, authProviderSignup } from '@/store/actions';
import { useState } from 'react';
import Image from 'next/image';
import { toast } from 'react-toastify';
import googlePic from '@/../public/google-logo.png';
import { Loading } from '@/components/common';

export function GoogleAuth({ authAction }: { authAction: EAuthAction }) {
  const dispatch = useAppDispatch();
  const [loading, setLoading] = useState(false);

  const buttonText = authAction == EAuthAction.SIGNUP ? 'SignUp' : 'SignIn';

  const handleGoogleAuth = async () => {
    try {
      setLoading(true);
      const result = await FirebaseClient.signInWithGooglePopup();
      const idToken = await result.user.getIdToken();
      if (idToken) {
        if (authAction == EAuthAction.SIGNIN) {
          await dispatch(authProviderSignin(idToken as string)).unwrap();
        }
        if (authAction == EAuthAction.SIGNUP) {
          await dispatch(authProviderSignup(idToken));
        }
      }
      setLoading(false);
    } catch (error) {
      toast.error(error?.message as string);
      setLoading(false);
    }
  };

  return (
    <>
      <div className="border-2 bg-white hover:border-indigo-500 rounded-lg mt-6 w-full flex justify-center font-medium max-w-[400px] max-h-12 min-w-full text-[#232323]">
   
        <button className="flex items-center" onClick={handleGoogleAuth} disabled={loading}>
          { loading && <Loading />}
          <p>{buttonText} with Google</p>
          <Image
            src={googlePic}
            alt="Google login"
            className="w-9 h-9"
          />
        </button>
      </div>
    </>
  );
}
