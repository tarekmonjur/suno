'use client';

import React from 'react';
import NavLangs from './NavLangs';
import NavbarContainer from './NavContainer';

export default function DefaultNavbar(): React.ReactElement {
  return (
    <NavbarContainer>
      <div className="w-full justify-end items-center flex">
        <div className="w-full justify-end items-center flex">
          <NavLangs />
        </div>
      </div>
    </NavbarContainer>
  );
}
