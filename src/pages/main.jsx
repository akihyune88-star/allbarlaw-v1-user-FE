//* react core
import { useEffect, useState } from 'react'

//* external
import { Header, MainMobile, MainWeb } from '../components/organisms'
import { BREAK_POINT } from '../constants'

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

  return (
    <>
      <Header />
      {isMobile ? <MainMobile /> : <MainWeb />}
    </>
  )
}

export default Main
