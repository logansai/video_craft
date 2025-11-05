import React from 'react'
import Timestamps from "@/components/timestamps";
import Clipit from "@/components/clipit";
import Articulate from "@/components/articulate/articulate";
import Ad from "@/components/ad";
import About from "@/components/about";

const ClipIt = () => {
  return (
    <div
      id="body"
      className="bg-background w-screen xl:px-10 xl:py-4 p-0  sm:p-8"
    >
      <div className="flex gap-4 h-[45px]">
        <div className="  bg-inside border-ui border-4 w-[94%] h-full  rounded-lg "></div>
        <div className=" items-center bg-inside p-2 align-center grow bg-ui h-[40px] rounded-full border-transparent  ">
          {" "}
          Premium
        </div>
      </div>

      <div className="xl:grid xl:grid-cols-3 xl:grid-rows-6 xl:gap-10 rounded-lg flex-col flex   gap-4 ">
        <div className="xl:col-start-1 xl:col-end-3 xl:row-start-1 xl:row-end-3  rounded-lg order-1 xl:w-[100%] min-w-fit ">
          <Timestamps />
        </div>
        <div className="col-start-1 col-end-3 row-start-3 row-end-6 order-3  min-w-fit">
          <Articulate />
        </div>
        <div className="col-start-1 col-end-4 row-start-6 row-end-6 order-4  min-w-fit">
          <About />
        </div>
        <div className="col-start-3 col-end-4 xl:border-[10px] row-start-4 row-end-6  flex flex-col order-5  min-w-fit">
          <Ad />
        </div>
        <div className="col-start-3 col-end-4 row-start-1 row-end-4 rounded-lg order-2  min-w-fit">
          <Clipit />
        </div>
      </div>
    </div>
  )
}

export default ClipIt
