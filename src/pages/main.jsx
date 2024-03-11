//* react core

//* external

//* internal
import MobileMain from './mobileMain'
import WebMain from './webMain'
import { useMediaQuery } from '../hooks'

const Main = () => {
  const { isMobile } = useMediaQuery()

  return <>{isMobile ? <MobileMain /> : <WebMain />}</>
}

export default Main
