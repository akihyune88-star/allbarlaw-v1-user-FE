//* react core
import { useEffect } from 'react'

//* external
import { useLocation, useSearchParams } from 'react-router-dom'

const ScrollToTop = () => {
  const { pathname } = useLocation()
  const [params, setParams] = useSearchParams()
  const videoId = params.get('video')

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname, videoId])

  return null
}

export default ScrollToTop
