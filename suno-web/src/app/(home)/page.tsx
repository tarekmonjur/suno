'use client';
import Hero from "@/components/Hero";
import SunoFeature from "@/components/Home/SunoFeature";
import { FirebaseClient } from "@/lib/firebase/firebaseClient";
import { authUserSelector, userSelector } from "@/store";
import { useEffect } from "react";
import { useSelector } from "react-redux";

 

export default function Home() {
  const user = useSelector(authUserSelector);
  console.log('user', user);
  // useEffect(() => {
  //   FirebaseClient.auth.onAuthStateChanged((user) => {
  //     console.log('stateUser', user);
  //   });
  // });
  return (
    <>
    <div className="m-2 md:mx-20 h-full max-w-[1403px] flex-col
    ">
    <Hero/>
    <SunoFeature/>
    </div>
    </>
  )
}
