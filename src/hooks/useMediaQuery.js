import _ from 'lodash'
import { useEffect, useState } from 'react'
import { BREAK_POINT } from '../constants'

const useMediaQuery = () => {
  const [windowSize, setWindowSize] = useState(window.innerWidth)
  const handleResize = _.debounce(() => {
    setWindowSize(window.innerWidth)
  }, 200)

  useEffect(() => {
    window.addEventListener('resize', handleResize)

    return () => {
      handleResize.cancel()
      window.removeEventListener('resize', handleResize)
    }
  }, [])

  const isMobileFold = windowSize < BREAK_POINT.MOBILE_FOLD
  const isMobile = windowSize < BREAK_POINT.MOBILE
  const isTablet = windowSize < BREAK_POINT.TABLET
  const isDesktop1280 = windowSize < BREAK_POINT.PC_1280
  const isDesktop1920 = windowSize < BREAK_POINT.PC_1920

  return { isMobileFold, isMobile, isTablet, isDesktop1280, isDesktop1920 }
}

export default useMediaQuery
