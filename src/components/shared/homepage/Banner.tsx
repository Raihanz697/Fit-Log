// import Image from 'next/image';
// import React from 'react';
// import bannerImg from '@/assets/banner.png'

// const Banner = () => {
//     return (
//         <section className='container mx-auto bg-[#15171D]'>
//             <div className='grid grid-cols-2 items-center justify-between gap-8 p-10'>
//                 <div>
//                     <h6 className='text-[#C2F800] '>WORKOUT LIBRARY</h6>
//                     <h2 className='font-bold text-4xl text-[#FFFFFF] mt-4'>
//                         TRAIN WITH INTENT. LOG <br /> EVERY SET.
//                     </h2>
//                     <p className='text-[#9CA3AF] mt-4'>
//                         FitLog is a dark, no-nonsense gym companion: pick a lift, lock it into today's plan, and watch the week's work add up.
//                     </p>
//                     <a
//   href="#library"
//   className="btn bg-[#C2F800] text-black px-6 py-3 mt-6 rounded-lg hover:bg-[#A7D600]"
// >
//   BROWSE WORKOUTS
// </a>
//                 </div>
//                 <div className='flex justify-end'>
//                     <Image src={bannerImg} alt="Workout Image" className='w-3/4' />
//                 </div>
//             </div>
//         </section>
//     );
// };

// export default Banner;

import Image from "next/image";
import React from "react";
import { Dumbbell } from "lucide-react";
import bannerImg from "@/assets/banner.png";

const Banner = () => {
  return (
    <section className="container mx-auto bg-[#15171D]">
      <div className="grid grid-cols-1 items-center justify-between gap-8 p-6 sm:p-10 md:grid-cols-2">
        <div>
          <h6 className="text-[#C2F800]">WORKOUT LIBRARY</h6>
          <h2 className="mt-4 text-3xl font-bold text-[#FFFFFF] sm:text-4xl">
            TRAIN WITH INTENT. LOG <br /> EVERY SET.
          </h2>
          <p className="mt-4 text-[#9CA3AF]">
            FitLog is a dark, no-nonsense gym companion: pick a lift, lock it
            into today&apos;s plan, and watch the week&apos;s work add up.
          </p>
          <a
            href="#library"
            className="btn mt-6 inline-flex items-center gap-2 rounded-lg bg-[#C2F800] px-6 py-3 text-black hover:bg-[#A7D600]"
          >
            <Dumbbell size={18} />
            BROWSE WORKOUTS
          </a>
        </div>
        <div className="flex justify-center md:justify-end">
          <Image src={bannerImg} alt="Workout Image" className="w-3/4" />
        </div>
      </div>
    </section>
  );
};

export default Banner;