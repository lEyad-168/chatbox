import React from 'react'

export default function Info() {
  return (
    <div className="grid w-[80vw] relative grid-rows-[1fr,7fr]">
      <div className="border-[1px] border-[#f5f5f5]"></div>
      <div className="border-[1px] border-[#f5f5f5]">
        <div className="px-[5%] py-[2%]">
          <div className="font-Poppins max-[1024px]:text-xl font-semibold text-2xl">About</div>
          <div className='text-[#9AA3A6] font-Poppins max-[1024px]:text-sm'>This application was Prepared, Developed and Programmed by the following : • Eyad Kamel</div>
        </div>
      </div>
    </div>)
}
