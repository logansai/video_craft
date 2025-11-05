import React from 'react'

const Layout = ({children, className=""}) => {
  return (
    <div className={`w-full h-full inline-block z-0 bg-light p-24 dark:bg-dark xl:p-24 xl:pt-2 lg:p-16 lg:pt-2 md:p-12 md:pt-2 sm:p-8 sm:pt-2 ${className}`}>
        {children}
    </div>
  )
}

export default Layout