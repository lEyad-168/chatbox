import React from 'react';
import NavList from './NavList';

export default function NavBar() {
  return (
    <div className='flex justify-between bg-[#012478] p-4'>
      <div className='text-white flex flex-row items-center'>
        <div className='text-white text-2xl font-Roboto font-semibold ml-2'>Advisor</div>
      </div>
      <NavList />
    </div>
)}
