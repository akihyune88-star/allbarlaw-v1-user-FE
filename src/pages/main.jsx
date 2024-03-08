//* react core

//* external

//* internal
import { BREAK_POINT } from '../constants'
import MobileMain from './mobileMain'
import WebMain from './webMain'
import { useMediaQuery } from '../hooks'
// import WebMain from './WebMain'

const Main = () => {
  const { isMobile } = useMediaQuery()

  return <>{isMobile ? <MobileMain /> : <WebMain />}</>
}

export default Main
