'use client';

import React from 'react';
import NavLangs from './NavLangs';
import NavbarContainer from './NavContainer';

export default function DefaultNavbar(): React.ReactElement {
  return (
    <NavbarContainer>
      <div className="flex w-full items-center justify-end">
        <div className="flex w-full items-center justify-end">
          <NavLangs />
        </div>
      </div>
    </NavbarContainer>
  );
}
