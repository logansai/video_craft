import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { useRouter } from "next/router";
import React, { useState, useEffect } from "react";
import useThemeSwitcher from "./hooks/useThemeSwitcher";
import VIDEOCRAFT from "../../public/assets/svg/videocraft.svg";
import {
  TwitterIcon,
  GithubIcon,
  LinkedInIcon,
  SunIcon,
  MoonIcon,
} from "./Icons";

const CustomLink = ({ href, title, className = "" }) => {
  const router = useRouter();

  return (
    <Link href={href} className={`${className} relative group text-lg`}>
      {title}
      <span
        className={`h-[1px] inline-block bg-dark absolute left-0 -bottom-0.5 group-hover:w-full transition-[width] ease duration-300
      ${router.asPath === href ? "w-full" : "w-0"}
      dark:bg-light`}
      ></span>
    </Link>
  );
};

const Navbar = () => {
  const [mode, setMode] = useThemeSwitcher();
  const [isOpen, setIsOpen] = useState(false);
  const handleClick = () => {
    setIsOpen(!isOpen);
  };

  const handleClose = (event) => {
    if (event.key === "Escape") {
      setIsOpen(false);
    }
  };

  const handlePopupClick = () => {
    setIsOpen(false);
  };

  useEffect(() => {
    document.addEventListener("keydown", handleClose);

    return () => {
      document.removeEventListener("keydown", handleClose);
    };
  }, []);

  return (
    <header
      className="font-jua-regular w-full px-10 py-6 font-medium flex items-center justify-center dark:text-light relative z-50 lg:px-16 md:px-12 sm:px-4 sm:border-b-0 border-b-0 border-solid border-dark dark:border-light"
    >
      {/* Desktop navbar logo */}
      <div
        className="w-full flex justify-between items-center"
        onClick={handlePopupClick}
      >
        <Link href="/">
          <div className="flex flex-row items-center justify-center ">
            <span className="pr-2">
              <Image
                src={VIDEOCRAFT}
                alt="Video Craft"
                className="sm:w-8 sm:h-8"
              />
            </span>
            <div className="text-dark dark:text-light lg:flex flex-col items-start justify-center hidden">
              <div className="text-[20px] sm:text-[15px] font-semibold">
                Video<span className="text-[#ba2e3f] font-semibold">Craft</span>
              </div>
            </div>
            <div className="text-dark dark:text-light flex flex-col items-start justify-center lg:hidden">
              <div className="text-[20px] font-semibold">
                Video<span className="text-[#ba2e3f] font-semibold">Craft</span>
              </div>
            </div>
          </div>
        </Link>

        {/* Desktop navbar links */}
        <nav className="lg:hidden flex items-center justify-center flex-wrap">
          <CustomLink href="/clip-it" title="CLIP IT" className="mr-8" />
          <CustomLink href="/articulate-it" title="ARTICULATE" className="mx-8" />
          <CustomLink href="/optimize-it" title="VIDEO OPTIMIZER" className="mx-8" />
          <CustomLink href="/marketplace" title="MARKET PLACE" className="ml-8" />
        </nav>

        <div className=" cursor-pointer">
          <div className="bg-[#ffcfae] p-2 px-4 sm:p-1 sm:px-2 rounded-full">
            <span className="text-[#ff6801] sm:text-[14px]">Premium</span>
          </div>
        </div>
      </div>
      <div className="absolute left-[50%] top-2 translate-x-[-50%]"></div>
    </header>
  );
};

export default Navbar;
