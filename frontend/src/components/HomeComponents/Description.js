import React from 'react';
import { useState, useEffect } from 'react';

import Chat from './Chat';
import MenImage from '../../assets/images/student.jpg';
import WomenImage from '../../assets/images/advisor.jpg';
import whiteball from '../../assets/images/white-ball.png';
import orangeball from '../../assets/images/orange-ball.png';

export default function Description() {
  const [menChat, setMenChat] = useState(["I'd like to know what's the best plan for this semester?"]);
  const [womenChat, setWomenChat] = useState([]);

  useEffect(() => {
    const timer1 = setTimeout(() => {
      setWomenChat((prev) => [...prev, `You need to take this classes:Geographic and Maths`]);
    }, 2000);

    const timer2 = setTimeout(() => {
      setMenChat((prev) => [...prev, `Great! Thanks for your advice!`]);
    }, 4000);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, []);

  return (
    <div className='h-[85%] grid grid-cols-2 gap-4 max-[1400px]:grid-cols-[4fr,5fr] max-[1300px]:grid-cols-[3fr,5fr] max-[1127px]:grid-rows-2 max-[1127px]:grid-cols-[1fr] max-[451px]:grid-rows-1'>
      <div className='flex flex-col justify-center items-start'>
        <div className='text-white text-5xl font-semibold font-Poppins max-[1300px]:text-3xl max-[1127px]:text-5xl max-[607px]:text-4xl'>
          Chat easy, instantly and wherever you go
        </div>
        <p className='mt-10 text-white text-lg font-semibold font-Roboto'>
          The easiest & fastest way to live chat with Dean's Office, Academic Advisors, Diffrent departments and more.
        </p>
      </div>
      <div className='relative max-[451px]:hidden'>
        <div className="absolute w-[50%] top-[20%] translate-y-[-20%] left-[95%] z-[555] translate-x-[-95%] max-[1127px]:top-[-15%]">
          {menChat.map((val, ind) => (
            <Chat isMale={true} key={ind} message={val} />
          ))}
        </div>
        <div className='absolute w-[50%] top-[68%] translate-y-[-68%] left-[15%] z-[87] translate-x-[-15%] max-[1127px]:top-[78%]'>
          {womenChat.map((val, ind) => (
            <Chat isMale={false} key={ind} message={val} />
          ))}
        </div>
        <img alt='men pic' className="w-[55%] rounded-[20px] absolute top-[30%] z-50 translate-y-[-30%] max-[1127px]:top-[0%]" src={MenImage} />
        <img alt='women pic' className="w-[55%] rounded-[20px] absolute top-[89%] translate-y-[-84%] z-30 left-[95%] max-[1127px]:top-[100%] translate-x-[-95%]" src={WomenImage} />        <img alt='ball' className='absolute top-[10%] translate-y-[-10%] left-[25%] translate-x-[-25%]' src={whiteball} />
        <img alt='ball' className='absolute top-[84%] translate-y-[-84%] left-[5%] translate-x-[-5%]' src={orangeball} />
        <img alt='orange-ball' className='absolute top-[15%] translate-y-[-15%] left-[95%] translate-x-[-95%]' src={orangeball} />
      </div>
    </div>
  );
}
