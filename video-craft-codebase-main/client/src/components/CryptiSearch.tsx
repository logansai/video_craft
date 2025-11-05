// import Link from 'next/link';
// import React from 'react'
// import { CiSearch } from "react-icons/ci";

// const CryptiSearch = () => {
//     return (
//         <main className='flex flex-row p-0 items-center justify-between font-montserrat'>
//             <div className='bg-blue-200 w-[60rem] h-[40rem] rounded flex items-start justify-center'>
//                 <Link href="#"><div className='mt-6 '><CiSearch className='w-10 h-10' /></div></Link>
//                 <div className='bg-light w-[50rem] h-10 mt-6 rounded-full'>
//                     <span className='border-1 border-dark border-solid rounded-full'>
//                         <input type="search" name="cryptic-search" id="" className='bg-[#1e1e1e] w-full h-full text-light rounded-full p-4' placeholder='Paste a URL or search' />
//                     </span>
//                 </div>

//                 {/* <div className="box">
//                     <input type="text" placeholder='Paste a URL or search'/>
//                     <a href="#">
//                         <i className='fas fa-search'></i>
//                     </a>
//                 </div> */}
//             </div>
//             <div></div>
//             <div></div>

//             <div className='bg-red-200 w-[20rem] h-[40rem] rounded'>
//                 <div></div>
//                 <div></div>
//                 <div></div>
//             </div>
//         </main>
//     )
// }

// export default CryptiSearch

import Link from 'next/link';
import React from 'react'
import { CiSearch } from "react-icons/ci";
import Timestamps from "@/components/timestamps";
import Clipit from "@/components/clipit";
import Articulate from "@/components/articulate/articulate";
import Ad from "@/components/ad";
import About from "@/components/about";

const CryptiSearch = () => {
    return (
        <main className='flex flex-row p-0 items-center justify-between font-montserrat'>
            <div id="" className="" >
                <div className='flex flex-row items-center justify-center'>
                    <div className="relative">
                        <Timestamps />
                    </div>
                    {/* <div className="rounded-lg">
                        <Clipit />
                    </div> */}
                </div>

                {/* <div className="mt-80 grid grid-cols-3 grid-rows-6 rounded-lg flex-col  gap-4 ">
                    <div className="col-start-1 col-end-3 row-start-1 row-end-3  rounded-lg order-1 w-[100%] min-w-fit ">
                        <Timestamps />
                    </div>
                    <div className="col-start-1 col-end-3 row-start-3 row-end-6 order-3  min-w-fit">
                        <Articulate />
                    </div>
                    <div className="col-start-1 col-end-4 row-start-6 row-end-6 order-4  min-w-fit">
                        <About />
                    </div>
                    <div className="col-start-3 col-end-4 border-[10px] row-start-4 row-end-6  flex flex-col order-5  min-w-fit">
                        <Ad />
                    </div>
                    <div className="col-start-3 col-end-4 row-start-1 row-end-4 rounded-lg order-2  min-w-fit">
                        <Clipit />
                    </div>
                </div> */}
            </div>
        </main>
    )
}

export default CryptiSearch
