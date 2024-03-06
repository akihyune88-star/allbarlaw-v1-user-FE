//* react core
import { useEffect, useState } from 'react'

//* external

import { BREAK_POINT } from '../constants'
import MobileMain from './mobileMain'
import WebMain from './webMain'

//* internal

const Main = () => {
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth
      setIsMobile(width <= BREAK_POINT.MOBILE)
    }

    window.addEventListener('resize', handleResize)
    handleResize()

    return () => {
      window.removeEventListener('resize', handleResize)
    }
  }, [])

  return <>{isMobile ? <MobileMain /> : <WebMain />}</>
}

export default Main
