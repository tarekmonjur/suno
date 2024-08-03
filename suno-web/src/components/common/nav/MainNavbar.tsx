'use client';

import React from 'react';

import MobileNavBar from './MobileNavbar';
import NavItems, { NavItemSignUp } from './NavItems';
import { EIconName } from './NavIcons';
import NavLangs from './NavLangs';
import NavProfile from './NavProfile';
import NavbarContainer from './NavContainer';
import { useFirebaseAuthUser } from '@/store';

export default function MainNavbar(): React.ReactElement {
  const { data, loading, isLoggedIn } = useFirebaseAuthUser();
  return (
    <NavbarContainer>
      <div className="w-full justify-between items-center lg:space-x-4 hidden lg:flex">
        <div className="w-full justify-between items-center lg:space-x-6 space-x-8 flex">
          <NavItems icon={EIconName.HOME} name="Home" path="/" />
          <NavItems icon={EIconName.CREATE} name="Create" path="/create" />
          <NavItems icon={EIconName.LIBRARY} name="Library" path="/songs" />
          <NavItems icon={EIconName.EXPLORE} name="Explore" path="/explore" />
          {!isLoggedIn && (
            <>
              <NavItems name="Login" path="/signin" />
              <NavItemSignUp />
            </>
          )}
          {isLoggedIn && <NavProfile />}
        </div>
        <NavLangs />
      </div>

      {/* below section only for MD screen and mobile screens */}
      <MobileNavBar isLoggedIn={isLoggedIn} />
    </NavbarContainer>
  );
}
