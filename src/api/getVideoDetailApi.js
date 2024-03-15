import { VALTIO } from '../constants/valtio'
import instance from './instance'

export const getVideoDetailApi = async videoCaseId => {
  try {
    const { data } = await instance.get(`/cases/video/${videoCaseId}`)

    Object.entries(data).map(([key, value]) => {
      VALTIO.DETAIL_VIDEO[key] = value
    })

    return { isSuccess: true }
  } catch (error) {
    console.log('getVideoDetailApi에러', error)

    return { isSuccess: false }
  }
}
