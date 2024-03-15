import { VALTIO } from '../constants/valtio'
import instance from './instance'

export const getVideoDetailApi = async videoCaseId => {
  try {
    const { data } = await instance.get(`/cases/video/${videoCaseId}`)
    VALTIO.DETAIL_VIDEO.isDetail = true

    Object.entries(data).map(([key, value]) => {
      VALTIO.DETAIL_VIDEO[key] = value
    })
    console.log('VALTIO.DETAIL_VIDEO.isDetail', VALTIO.DETAIL_VIDEO.isDetail)
    return { isSuccess: true }
  } catch (error) {
    console.log('getVideoDetailApi에러', error)
    VALTIO.DETAIL_VIDEO.isDetail = false

    return { isSuccess: false }
  }
}
