import Head from 'next/head'
import Image from 'next/image'
import favicon from '../../public/assets/svg/favicon/favicon.ico'

const NotFound = () => {
    return (
        <>
        <Head>
        <title></title>
        <meta name="description" content="VideoCraft created by team Cryptic Crew" />
        <link rel="icon" type="image/svg" src="../../public/assets/svg/favicon/favicon-32x32.png" sizes="32x32" />
        <link rel="icon" type="image/svg" src="../../public/assets/svg/favicon/android-chrome-192x192.png" sizes="192x192" />
        <link rel="icon" type="image/svg" src="../../public/assets/svg/favicon/favicon-16x16.png" sizes="16x16" />
        <link rel="apple-touch-icon" src="../../public/assets/svg/favicon/apple-touch-icon.png" sizes="180x180" />
      </Head>
        <main className='text-dark dark:text-light'>
        <div className="h-[100vh] w-[100vw] flex items-center justify-center">
            <h1 className="text-2xl">404 | Page Not Found!</h1>
            <Image src={favicon} />
        </div>
        </main>
        </>
    )
}

export default NotFound