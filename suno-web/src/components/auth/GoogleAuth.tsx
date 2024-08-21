'use client';

import { FirebaseClient } from '@/lib/firebase/firebaseClient';
import { EAuthAction, HttpStatus, IUnsafeObject } from '@/shared/types';
import { useAppDispatch } from '@/store';
import { authProviderSignin, authProviderSignup } from '@/store/actions';
import { useState } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { toast } from 'react-toastify';
import googlePic from '@/public/img/google-logo.png';
import { Loading } from '@/components/common';

export function GoogleAuth({ authAction }: { authAction: EAuthAction }) {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const [loading, setLoading] = useState(false);

  const buttonText = authAction == EAuthAction.SIGNUP ? 'SignUp' : 'SignIn';

  const handleGoogleAuth = async () => {
    try {
      setLoading(true);
      const result = await FirebaseClient.signInWithGooglePopup();
      const idToken = await result.user.getIdToken();
      if (idToken) {
        let result = {} as any;
        if (authAction == EAuthAction.SIGNIN) {
          result = await dispatch(
            authProviderSignin(idToken as string),
          ).unwrap();
        }
        if (authAction == EAuthAction.SIGNUP) {
          result = await dispatch(authProviderSignup(idToken)).unwrap();
        }
        if (result?.success && result?.statusCode == HttpStatus.OK) {
          setLoading(false);
          router.prefetch((result?.redirectTo as string) ?? '/create');
        }
      }
      setLoading(false);
    } catch (error) {
      const { message } = error as unknown as IUnsafeObject;
      toast.error(message as string);
      setLoading(false);
    }
  };

  return (
    <>
      <div className="mt-6 flex max-h-12 w-full min-w-full max-w-[400px] justify-center rounded-lg border-2 bg-white font-medium text-[#232323] hover:border-indigo-500">
        <button
          className="flex items-center"
          onClick={handleGoogleAuth}
          disabled={loading}
        >
          {loading && <Loading />}
          <p>{buttonText} with Google</p>
          <Image src={googlePic} alt="Google login" className="h-9 w-9" />
        </button>
      </div>
    </>
  );
}
