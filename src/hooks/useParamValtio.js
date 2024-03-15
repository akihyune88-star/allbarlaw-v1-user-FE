import { useLocation } from 'react-router-dom'
import { useSnapshot } from 'valtio'
import { VALTIO } from '../constants/valtio'
import { ROUTES } from '../constants'

const useParamValtio = () => {
  const { pathname } = useLocation()

  switch (pathname) {
    case ROUTES.CASE_LIST:
      return useSnapshot(VALTIO.CASE_LIST)
    case ROUTES.CASE_VIDEO:
      return useSnapshot(VALTIO.CASE_VIDEO)
    default:
      return useSnapshot(VALTIO.DETAIL_VIDEO)
  }
}

export default useParamValtio
