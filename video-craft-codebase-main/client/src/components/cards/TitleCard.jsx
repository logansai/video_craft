import Link from 'next/link'
import React from "react";
import Image from 'next/image';
import { motion } from 'framer-motion'
import { useRouter } from 'next/router'
import CROWN from '../../../public/assets/img/premium-crown.png'

const TitleCard = ({ link, title, featuredImage, description, className = "", premium }) => {

  const router = useRouter();
  const FramerImage = motion(Image);

  return (
    <div className={`relative flex-shrink-0 block sm:w-[20rem] w-[22rem] sm:h-[16rem] h-[18rem] sm:mr-0 mb-16  rounded-lg shadow-2xl border border-solid border-dark bg-light dark:border-light dark:bg-dark ${className}`}>
        {/* <span className="absolute inset-0 lg:border-4 border-2 border-[#7618df] border-dashed rounded-lg"></span> */}
        {/* <div className="relative flex flex-col h-full w-full rounded-lg group-hover:-translate-x-2 group-hover:-translate-y-2 transition-transform duration-300"> */}
        <div className="relative flex flex-col h-full w-full rounded-lg">
          <div className="overflow-hidden rounded-t-lg bg-[#7618df] flex-shrink-0 border-[#7618df] border-b-4 ">
            <Link href={link} target='_blank'>
            <FramerImage
              src={featuredImage}
              alt={title}
              className="object-cover w-full h-full rounded-t-lg "
              id="featured-image"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.2 }}  
              priority
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 50vw"
              />
              </Link>
          </div>
          <div className=" relative overflow-hidden flex flex-col justify-between flex-1 p-4 text-dark dark:text-light bg-light dark:bg-dark rounded-b-lg">
            <div>
              <span className="flex flex-row align-middle">
                <Link href={link} target='_blank' className="font-semibold text-sm uppercase relative group flex items-center justify-center ">
                  <span className='flex items-center justify-center'>{title} {!premium ? <span className='pl-1'><Image src={CROWN} className='w-4 h-4'/></span> : ""}</span>
                  <span className={`h-[1px] inline-block bg-dark absolute left-0 -bottom-0.5 group-hover:w-full transition-[width] ease duration-300 ${router.asPath === link ? 'w-full' : 'w-0'} dark:bg-light`}></span>
                  </Link>
              </span>
              <p className="mt-2 text-base sm:text-sm text-gray-500 dark:text-gray-400 line-clamp-1">{description}</p>
            </div>
          </div>
        </div>
    </div>
  );
};

export default TitleCard;
