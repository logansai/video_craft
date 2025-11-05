import Link from "next/link";
import React, { useState } from "react";
import { CiSearch } from "react-icons/ci";

import YT from "../../public/assets/svg/youtube-com.svg";
import Image from "next/image";

function Timestamps() {
  const [inputValue, setInputValue] = useState(
    "https://www.youtube.com/embed/cEHFzvU-pzk"
  );
  const [searchValue, setSearchValue] = useState("");

  const handleInputChange = (event: {
    target: { value: React.SetStateAction<string> };
  }) => {
    setInputValue(event.target.value);
  };

  const handleSearchValueChange = (event: {
    target: { value: React.SetStateAction<string> };
  }) => {
    setSearchValue(event.target.value);
  };

  let ts = 87;
  return (
    <>
      <div className="rounded-lg border-white pb-8 flex flex-col items-center justify-center  ">

        <h1 className='uppercase font-jua-regular text-3xl md:text-xl pt-0 mb-4'>Clip It</h1>


        {/* cryptic search */}
        <div className="overflow-hidden [&:has(textarea:focus)]:border-light [&:has(textarea:focus)]:shadow-[0_2px_6px_rgba(0,0,0,.05)] bg-dark border border-solid rounded-full w-[80%] flex items-center justify-center">
          <button onClick={handleInputChange}>
            <CiSearch className="w-10 h-10 mt-0 pt-0 pl-2 fill-light" />
          </button>
          <div className="w-full rounded-full">
            <span className="">
              <input
                type="search"
                name="cryptic-search"
                id=""
                className='bg-[#1e1e1e] bg-opacity-60 w-full h-full text-light outline-none p-4 rounded-full'
                placeholder='Paste a URL or search'
                value={inputValue ? inputValue : ''}
                onChange={handleInputChange}
              />
            </span>
          </div>
        </div>

        <div className=" h-full w-full mt-8 flex-row md:flex-col gap-6 flex items-start md:items-center justify-center ">
          <div className="w-[50%] md:w-[80%] rounded-sm border-1">
            <div className="w-full h-full flex rounded-t-xl bg-white">
              {/* https://www.youtube.com/embed/cEHFzvU-pzk */}
              {/* <iframe
                className="aspect-video w-full  "
                src="https://www.youtube.com/embed/cEHFzvU-pzk?si=5Ln97cTN9fvHk0Vs;start=17"
                title="YouTube video player"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              ></iframe> */}
              <iframe
                className="aspect-video w-full rounded-t-xl"
                src={`${inputValue}?si=PZfmJnE7FCjKe7JQ`}
                // src={inputValue}
                title="YouTube video player"
              ></iframe>
              {/* <iframe
                className="aspect-video w-full rounded-t-xl"
                src={`https://www.youtube-nocookie.com/embed/cEHFzvU-pzk?si=j15sfnC6O-ostCSs&amp;start=${ts}`}
                title="YouTube video player"
              ></iframe> */}
            </div>
            <div className="h-[40px] bg-background  rounded-b-xl text-white flex justify-center items-center ">
              Never Gonna Give You Up
            </div>
          </div>
          <div className="rounded-lg w-[30%] md:w-[80%] ">
            <div className="w-full bg-dark flex border border-solid border-light rounded-full items-center justify-center">
              <button onClick={handleSearchValueChange}>
                <CiSearch className="w-10 h-10 mt-0 pt-0 pl-2 pr-0 fill-light" />
              </button>
              <div className="w-[50rem] rounded-full">
                <span className="border-1 border-dark border-solid rounded-full">
                  <input
                    type="search"
                    name="cryptic-search"
                    id=""
                    className="bg-[#1e1e1e] w-full h-full text-light outline-none p-4 rounded-full"
                    placeholder="Search in video"
                    value={searchValue ? searchValue : 'required'}
                    onChange={handleSearchValueChange}
                  />
                </span>
              </div>
            </div>
            <div className="h-full w-full text-black flex-col px-0 py-4  flex xl:flex items-start ">
              {/* <div className="flex justify-center px-8 mt-1">
                Transcript
              </div> */}
              <div className=" flex justify-center px-8 mt-2 rounded-full">
                <a href="#" className="hover:text-blue-500 font-medium">
                  00:20
                </a>{" "}
                -{" "}
                <a href="#" className="hover:text-blue-500 font-medium">
                  00:26
                </a>{" "}

                : <span className="font-bold">the requiered</span>
              </div>
              <div className=" flex justify-center px-8 mt-2 rounded-full">
                <a href="#" className="hover:text-blue-500 font-medium">
                  03:21
                </a>{" "}
                -{" "}
                <a href="#" className="hover:text-blue-500 font-medium">
                  04:12
                </a>{" "}
                : <span className="font-bold">requiered tokens</span>
              </div>
              <div className=" flex justify-center px-8 mt-2 rounded-full">
                <a href="#" className="hover:text-blue-500 font-medium">
                  04:18
                </a>{" "}
                -{" "}
                <a href="#" className="hover:text-blue-500 font-medium">
                  05:20
                </a>{" "}
                : <span className="font-bold">requirements for the model</span>
              </div>
              <div className=" flex justify-center px-8 mt-2 rounded-full">
                <a href="#" className="hover:text-blue-500 font-medium">
                  05:28
                </a>{" "}
                -{" "}
                <a href="#" className="hover:text-blue-500 font-medium">
                  05:29
                </a>{" "}
                : <span className="font-bold">requiered security concerns</span>
              </div>
              <div className=" flex justify-center px-8 mt-2 rounded-full">
                <a href="#" className="hover:text-blue-500 font-medium">
                  06:38
                </a>{" "}
                -{" "}
                <a href="#" className="hover:text-blue-500 font-medium">
                  08:02
                </a>{" "}
                : <span className="font-bold">the requiered</span>
              </div>
              <div className=" flex justify-center px-8 mt-2 rounded-full">
                <a href="#" className="hover:text-blue-500 font-medium">
                  08:49
                </a>{" "}
                -{" "}
                <a href="#" className="hover:text-blue-500 font-medium">
                  08:51
                </a>{" "}
                : <span className="font-bold">the requiered</span>
              </div>
              <div className=" flex justify-center px-8 mt-2 rounded-full">
                <a href="#" className="hover:text-blue-500 font-medium">
                  09:19
                </a>{" "}
                -{" "}
                <a href="#" className="hover:text-blue-500 font-medium">
                  09:35
                </a>{" "}
                : <span className="font-bold">the requiered</span>
              </div>
              <div className=" flex justify-center px-8 mt-2 rounded-full">
                <a href="#" className="hover:text-blue-500 font-medium">
                  09:41
                </a>{" "}
                -{" "}
                <a href="#" className="hover:text-blue-500 font-medium">
                  09:48
                </a>{" "}
                : <span className="font-bold">the requiered</span>
              </div>
              <div className=" flex justify-center px-8 mt-2 rounded-full">
                <a href="#" className="hover:text-blue-500 font-medium">
                  09:21
                </a>{" "}
                -{" "}
                <a href="#" className="hover:text-blue-500 font-medium">
                  09:31
                </a>{" "}
                : <span className="font-bold">the requiered</span>
              </div>
            </div>
          </div>
        </div>

        <div className="w-[80%] h-14 sm:h-56 mt-6 rounded-full items-center justify-center">
          <div className="grid grid-cols-4 lg:grid-cols-2 sm:grid-cols-1 items-center justify-center gap-10  px-20 text-light">
            <div className="font-semibold font-jua-regular flex items-center justify-center bg-[#1e1e1e] bg-opacity-90 rounded-full p-1 px-4">
              <span className="pr-2">
                <Image src={YT} className="w-8 h-8"></Image>
              </span>
              Download
            </div>
            <div className="font-semibold font-jua-regular flex items-center justify-center bg-[#1e1e1e] bg-opacity-90 rounded-full p-[10px] px-8">
              Clip It
            </div>
            <div className="font-semibold font-jua-regular flex items-center justify-center bg-[#1e1e1e] bg-opacity-90 rounded-full p-[10px] px-8">
              Articulate
            </div>
            <div className="font-semibold font-jua-regular flex items-center justify-center bg-[#1e1e1e] bg-opacity-90 rounded-full p-[10px] px-8">
              Suggesstions
            </div>
          </div>
        </div>
        <div className="h-20"></div>
      </div>
    </>
  );
}
export default Timestamps;
