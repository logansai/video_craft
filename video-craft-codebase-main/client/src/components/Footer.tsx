import Link from 'next/link'
import React from 'react'

const Footer = () => {
    return (
        <footer className='border border-t-dark'>
            <div className='grid grid-cols-2 md:grid-cols-1 p-8 md:pt-8 md:pl-0'>
                <div className='flex flex-col items-start justify-center pl-20 md:pl-12'>
                    <h1 className='text-3xl md:text-xl font-jua-regular flex items-center justify-center'>VideoCraft <span className='text-sm pl-2 pb-4 font-bold'><Link href="\">🡥</Link></span></h1>
                    <div className='pt-4 md:text-sm'>
                        <div><Link href="/">Home</Link> / <Link href="/">Tools</Link> / <Link href="/">Blog</Link> / <Link href="/">About U</Link>s / <Link href="/">Payment & Subscription</Link> / <Link href="/">Contact Us</Link></div>
                    </div>
                    <div className='p-2 pl-0 md:text-sm'>&copy; 2024 — VidoCraft</div>
                </div>
                <div className='flex items-start justify-center md:pt-4 md:text-sm'>
                    <div className='flex flex-col items-start justify-center'>
                        <span className='text-black'>Contact Us</span> <Link href={`mailto:contact.videocraft@gmail.com`} className='hover:underline-offset-4'>
                            <span className='font-montserrat text-2xl md:text-lg !font-thin pt-4 '>contact.videocraft@gmail.com</span></Link>

                        <div className='flex flex-row items-center justify-center'>
                            <div className='flex flex-col items-start justify-center pr-[11rem]'>
                                <h1 className='mt-8 font-semibold'>Location</h1>
                                <span className='pt-2'>India</span>
                            </div>
                            <div className='flex flex-col items-start justify-center'>
                                <h1 className='mt-8 font-semibold'>Cryptic-Crew</h1>
                                <span className='pt-2'>SUS HACKS</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    )
}

export default Footer
