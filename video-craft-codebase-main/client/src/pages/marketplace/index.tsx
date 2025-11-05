import Layout from '@/components/Layout'
import TitleCard from '@/components/cards/TitleCard'
import DescriptionCard from '@/components/cards/DescriptionCard'
import ScriptsCard from '@/components/cards/ScriptsCard'
import React from 'react'
import thumbnail from '../../../public/assets/img/thumbnail.png'
import Education_Title from '../../../public/assets/img/titles/education-titles.png'
import VlogsAndLifestyleTitles from '../../../public/assets/img/titles/vlogs-and-lifestyle-titles.png'
import SportsTitles from '../../../public/assets/img/titles/sports-titles.png'
import GamingTitles from '../../../public/assets/img/titles/gaming-titles.png'
import BeautyAndFashionTitles from '../../../public/assets/img/titles/beauty-and-fashion-titles.png'
import EntertainmentTitles from '../../../public/assets/img/titles/entertainment-titles.png'
import TechReviewsAndTutorialsTitles from '../../../public/assets/img/titles/tech-reviews-and-tutorials-titles.png'
import MusicTitles from '../../../public/assets/img/titles/music-titles.png'
import BeautyAndFashionDescriptions from '../../../public/assets/img/descrptions/beauty-and-fashion-descriptions.png'
import EducationDescriptions from '../../../public/assets/img/descrptions/education-descriptions.png'
import EntertainmentDescriptions from '../../../public/assets/img/descrptions/entertainment-descriptions.png'
import GamingDescriptions from '../../../public/assets/img/descrptions/gaming-descriptions.png'
import MusicDescriptions from '../../../public/assets/img/descrptions/music-descriptions.png'
import SportsDdescriptions from '../../../public/assets/img/descrptions/sports-descriptions.png'
import TechReviewsAndTutorialsDescriptions from '../../../public/assets/img/descrptions/tech-reviews-and-tutorials-descriptions.png'
import VlogsAndLifestyleDescriptions from '../../../public/assets/img/descrptions/vlogs-and-lifestyle-descriptions.png'
import Link from 'next/link'

const Marketplace = () => {
  return (
    <main className=''>
      <Layout className='mt-0 pt-0'>
        <div >


          <h1 className='uppercase font-jua-regular text-3xl md:text-xl pt-0 mb-4 flex items-center justify-center'>Market Place</h1>


          <div className='flex items-center justify-center font-montserrat gap-10 md:gap-2 px-4'>
            <Link href="#Titles" >
              <div className='py-2 px-4 rounded-full border-2 border-solid border-dark font-semibold'>Titles</div>
            </Link>
            <Link href="#Descriptions">
              <div className='py-2 px-4 rounded-full border-2 border-solid border-dark font-semibold'>Descriptions</div>
            </Link>
            <Link href="#Scripts">
              <div className='py-2 px-4 rounded-full border-2 border-solid border-dark font-semibold'>Scripts</div>
            </Link>
          </div>

          <div>
            <h1 id="Titles" className='text-3xl font-jua-regular py-6 pl-4'>Titles</h1>
          </div>

          <div className='flex items-center justify-center'>

            <div className='grid grid-cols-4 2xl:grid-cols-3 xl:grid-cols-2 md:grid-cols-1 items-center justify-center'>

              <TitleCard
                className={`mr-6`}
                link=""
                title="Education Titles"
                featuredImage={Education_Title}
                description=""
                premium={true}
              />

              <TitleCard
                className={`mr-6`}
                link=""
                title="Vlogs and Lifestyle Titles"
                featuredImage={VlogsAndLifestyleTitles}
                description=""
                premium={``}
              />

              <TitleCard
                className={`mr-6`}
                link=""
                title="Sports Titles"
                featuredImage={SportsTitles}
                description=""
                premium={``}
              />

              <TitleCard
                className={`mr-6`}
                link=""
                title="Gaming Titles"
                featuredImage={GamingTitles}
                description=""
                premium={``}
              />

              <TitleCard
                className={`mr-6`}
                link=""
                title="Beauty and Fashion Titles"
                featuredImage={BeautyAndFashionTitles}
                description=""
                premium={``}
              />

              <TitleCard
                className={`mr-6`}
                link=""
                title="Entertainment Titles"
                featuredImage={EntertainmentTitles}
                description=""
                premium={``}
              />

              <TitleCard
                className={`mr-6`}
                link=""
                title="Music Titles"
                featuredImage={MusicTitles}
                description=""
                premium={``}
              />

              <TitleCard
                className={`mr-6`}
                link=""
                title="Tech Reviews and Tutorials Titles"
                featuredImage={TechReviewsAndTutorialsTitles}
                description=""
                premium={``}
              />


            </div>

          </div>

          <div>
            <h1 id="Descriptions" className='text-3xl font-jua-regular py-6 pl-4'>Descriptions</h1>
          </div>

          <div className='flex items-center justify-center'>
            <div className='grid grid-cols-4 2xl:grid-cols-3 xl:grid-cols-2 md:grid-cols-1 items-center justify-center'>
              <DescriptionCard
                className={`mr-6`}
                link=""
                itle="Vlogs and Lifestyle Titles"
                featuredImage={VlogsAndLifestyleTitles}
                description=""
                premium={``}
              />

              <DescriptionCard
                className={`mr-6`}
                link=""
                title="Gaming Descriptions"
                featuredImage={GamingDescriptions}
                description=""
                premium={``}
              />

              <DescriptionCard
                className={`mr-6`}
                link=""
                title="Tech Reviews and Tutorials Titles"
                featuredImage={thumbnail}
                description=""
                premium={``}
              />

              <DescriptionCard
                className={`mr-6`}
                link=""
                title="Entertainment Title"
                featuredImage={thumbnail}
                description=""
                premium={``}
              />
            </div>

          </div>


          <div>
            <h1 id="Scripts" className='text-3xl font-jua-regular py-6'>Scripts</h1>
          </div>

          <div className='flex items-center justify-center overflow-hidden'>
            <div className='grid grid-cols-3 2xl:grid-cols-2 xl:grid-cols-2 md:grid-cols-1 items-center justify-center'>
              <ScriptsCard
                className={`mr-6`}
                link=""
                title="Music Descriptions"
                featuredImage={thumbnail}
                description=""
                premium={``}
              />

              <ScriptsCard
                className={`mr-6`}
                link=""
                title="Music Descriptions"
                featuredImage={thumbnail}
                description=""
                premium={``}
              />

              <ScriptsCard
                className={`mr-6`}
                link=""
                title="Music Descriptions"
                featuredImage={thumbnail}
                description=""
                premium={``}
              />

              <ScriptsCard
                className={`mr-6`}
                link=""
                title="Music Descriptions"
                featuredImage={thumbnail}
                description=""
                premium={``}
              />

              <ScriptsCard
                className={`mr-6`}
                link=""
                title="Music Descriptions"
                featuredImage={thumbnail}
                description=""
                premium={``}
              />

              <ScriptsCard
                className={`mr-6`}
                link=""
                title="Music Descriptions"
                featuredImage={thumbnail}
                description=""
                premium={``}
              />
            </div>

          </div>

        </div>
      </Layout>
    </main>
  )
}

export default Marketplace
