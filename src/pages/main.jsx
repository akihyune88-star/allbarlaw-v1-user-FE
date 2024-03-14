//* react core
import { useEffect } from 'react'

//* external
import _ from 'lodash'

//* internal
import MobileMain from './mobileMain'
import WebMain from './webMain'
import { useMediaQuery } from '../hooks'
import { getInitApi } from '../api'
import { VALTIO } from '../constants/valtio'
import { useSnapshot } from 'valtio'

const Main = () => {
  const { categories } = useSnapshot(VALTIO.CATEGOTY)

  useEffect(() => {
    if (_.isEmpty(sessionStorage.getItem('categories'))) {
      getInitApi()
    }
  }, [])
  const { isMobile } = useMediaQuery()

  return <>{!_.isEmpty(categories) && (isMobile ? <MobileMain /> : <WebMain />)}</>
}

export default Main
