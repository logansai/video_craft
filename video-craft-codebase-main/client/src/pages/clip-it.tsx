import CryptiSearch from '@/components/CryptiSearch'
import Layout from '@/components/Layout'
import Timestamps from '@/components/timestamps'
import React from 'react'
import Clipit from '@/components/clipit'
import Articulate from '@/components/articulate/articulate'
import Footer from '@/components/Footer'

const Home = () => {
  return (
    <>
      <main className='w-full h-full'>
          {/* <CryptiSearch /> */}
          
          <Timestamps />
          {/* <Articulate /> */}
        {/* <Layout className='pt-0 mt-0'>
        </Layout> */}
      </main>
      {/* <Footer /> */}
    </>
  )
}

export default Home
