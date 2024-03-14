//* react core
import { useEffect } from 'react'

//* external
import _ from 'lodash'

//* internal
import MobileMain from './mobileMain'
import WebMain from './webMain'
import { useMediaQuery } from '../hooks'
import { getInitApi } from '../api'

const Main = () => {
  useEffect(() => {
    if (_.isEmpty(sessionStorage.getItem('categories'))) {
      getInitApi()
    }
  }, [])
  const { isMobile } = useMediaQuery()

  return <>{isMobile ? <MobileMain /> : <WebMain />}</>
}

export default Main
