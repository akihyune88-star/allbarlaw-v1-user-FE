import { useLocation } from 'react-router-dom'
import { useSnapshot } from 'valtio'
import { VALTIO } from '../constants/valtio'

const useParamValtio = () => {
  const { pathname } = useLocation()
  const blogType = {
    '/caselist': VALTIO.CASE_LIST,
    '/casevideo': VALTIO.CASE_VIDEO,
  }

  return useSnapshot(blogType[pathname])
}

export default useParamValtio
