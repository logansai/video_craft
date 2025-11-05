import React from 'react'
import { useState } from "react";

const OptimizeIt = () => {

  const [inputValue, setInputValue] = useState(
    "https://www.youtube.com/embed/cEHFzvU-pzk"
  );
  // const [searchValue, setSearchValue] = useState("");

  const handleInputChange = (event: {
    target: { value: React.SetStateAction<string> };
  }) => {
    setInputValue(event.target.value);
  };
  return (
    <main className='p-10 min-h-screen'>
      <div className='grid grid-cols-2 md:grid-cols-1 items-start justify-center'>
        <div className='flex flex-col md:order-2 pt-0 mt-6  ml-8'>


          <div className='bg-dark rounded-full'>
            <h1 className='p-4 text-light'>TItle of the video</h1>
          </div>

          <div className='bg-dark h-[20rem] rounded-xl mt-6'>
            <h1 className='p-4 text-light'>Description of the video</h1>
          </div>

          <div className='flex items-center !justify-start mt-10'>
            <div className='bg-dark hover:bg-dark/95 rounded-3xl mb-4 flex items-center justify-center mx-4 cursor-pointer'>
              <span className='p-4 text-light flex items-center justify-center'>
                <span className='px-1'>
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 30 30" width="18px" height="18px" className='fill-white'>
                    <path
                      d="M 15 3 C 12.031398 3 9.3028202 4.0834384 7.2070312 5.875 A 1.0001 1.0001 0 1 0 8.5058594 7.3945312 C 10.25407 5.9000929 12.516602 5 15 5 C 20.19656 5 24.450989 8.9379267 24.951172 14 L 22 14 L 26 20 L 30 14 L 26.949219 14 C 26.437925 7.8516588 21.277839 3 15 3 z M 4 10 L 0 16 L 3.0507812 16 C 3.562075 22.148341 8.7221607 27 15 27 C 17.968602 27 20.69718 25.916562 22.792969 24.125 A 1.0001 1.0001 0 1 0 21.494141 22.605469 C 19.74593 24.099907 17.483398 25 15 25 C 9.80344 25 5.5490109 21.062074 5.0488281 16 L 8 16 L 4 10 z" />
                  </svg>
                </span>
                <span>Title</span>

              </span>
            </div>
            <div className='bg-dark hover:bg-dark/95 rounded-3xl mb-4 flex items-center justify-center mx-4 cursor-pointer'>
              <span className='p-4 text-light flex items-center justify-center'>
                <span className='px-1'>
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 30 30" width="18px" height="18px" className='fill-white'>
                    <path
                      d="M 15 3 C 12.031398 3 9.3028202 4.0834384 7.2070312 5.875 A 1.0001 1.0001 0 1 0 8.5058594 7.3945312 C 10.25407 5.9000929 12.516602 5 15 5 C 20.19656 5 24.450989 8.9379267 24.951172 14 L 22 14 L 26 20 L 30 14 L 26.949219 14 C 26.437925 7.8516588 21.277839 3 15 3 z M 4 10 L 0 16 L 3.0507812 16 C 3.562075 22.148341 8.7221607 27 15 27 C 17.968602 27 20.69718 25.916562 22.792969 24.125 A 1.0001 1.0001 0 1 0 21.494141 22.605469 C 19.74593 24.099907 17.483398 25 15 25 C 9.80344 25 5.5490109 21.062074 5.0488281 16 L 8 16 L 4 10 z" />
                  </svg>
                </span>
                <span>Description</span>

              </span>
            </div>
            <div className='bg-dark hover:bg-dark/95 rounded-3xl mb-4 flex items-center justify-center mx-4 cursor-pointer'>
              <span className='p-4 text-light flex items-center justify-center'>
                <span className='px-1'>
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 30 30" width="18px" height="18px" className='fill-white'>
                    <path
                      d="M 15 3 C 12.031398 3 9.3028202 4.0834384 7.2070312 5.875 A 1.0001 1.0001 0 1 0 8.5058594 7.3945312 C 10.25407 5.9000929 12.516602 5 15 5 C 20.19656 5 24.450989 8.9379267 24.951172 14 L 22 14 L 26 20 L 30 14 L 26.949219 14 C 26.437925 7.8516588 21.277839 3 15 3 z M 4 10 L 0 16 L 3.0507812 16 C 3.562075 22.148341 8.7221607 27 15 27 C 17.968602 27 20.69718 25.916562 22.792969 24.125 A 1.0001 1.0001 0 1 0 21.494141 22.605469 C 19.74593 24.099907 17.483398 25 15 25 C 9.80344 25 5.5490109 21.062074 5.0488281 16 L 8 16 L 4 10 z" />
                  </svg>
                </span>
                <span>Title and Description</span>

              </span>
            </div>
            <div className='bg-dark hover:bg-dark/95 rounded-3xl mb-4 flex items-center justify-center mx-4 cursor-pointer'>
              <span className='p-4 text-light flex items-center justify-center'>
                <span>keywords</span>

              </span>
            </div>

          </div>

        </div>
        <div className='flex items-center md:order-1 mb-6 justify-center mt-6'>
          <div className="w-[90%] md:w-[98%] rounded-sm border-1">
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
        </div>
      </div>
    </main>
  )
}

export default OptimizeIt
