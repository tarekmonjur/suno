import React from 'react';
import Explore from './Explore';
import { Metadata } from 'next/types';

export const metadata: Metadata = {
  title: `${process.env.APP_DISPLAY_NAME} | Explore`,
  description: `${process.env.APP_DISPLAY_NAME}, explore ai music, explore ai songs, explore ai playlist, explore ai radio`,
};

const ExplorePage: React.FC = () => {
  return (
    <>
      <Explore />
    </>
  );
};

export default ExplorePage;
