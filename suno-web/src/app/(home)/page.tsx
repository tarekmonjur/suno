'use client';
import Hero from '@/components/Hero';
import SunoFeature from '@/components/Home/SunoFeature';
import { authUserSelector, useFirebaseAuthUser } from '@/store';
import { useSelector } from 'react-redux';

export default function Home() {
  const user = useSelector(authUserSelector);
  console.log('user', user);
  // useFirebaseAuthUser();
  return (
    <>
      <div
        className="m-2 md:mx-20 h-full max-w-[1403px] flex-col
    "
      >
        <Hero />
        <SunoFeature />
      </div>
    </>
  );
}
