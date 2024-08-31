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
  const { isLoggedIn, data } = useFirebaseAuthUser();
  return (
    <NavbarContainer>
      <div className="hidden w-full items-center justify-between lg:flex lg:space-x-4">
        <div className="flex w-full items-center justify-between space-x-8 lg:space-x-6">
          <NavItems icon={EIconName.HOME} name="Home" path="/" />
          <NavItems icon={EIconName.CREATE} name="Create" path="/create" />
          <NavItems
            icon={EIconName.LIBRARY}
            name="Library"
            path={isLoggedIn ? '/songs' : '/song'}
            isLoggedIn={isLoggedIn}
          />
          <NavItems icon={EIconName.EXPLORE} name="Explore" path="/explore" />
          {!isLoggedIn && (
            <>
              <NavItems name="Login" path="/signin" />
              <NavItemSignUp />
            </>
          )}
          {isLoggedIn && <NavProfile user={data} />}
        </div>
        <NavLangs />
      </div>

      {/* below section only for MD screen and mobile screens */}
      <MobileNavBar isLoggedIn={isLoggedIn} user={data} />
    </NavbarContainer>
  );
}
