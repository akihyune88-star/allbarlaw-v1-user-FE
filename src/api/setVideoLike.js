import { VALTIO } from '../constants/valtio'
import instance from './instance'

export const setVideoLike = async videoCaseId => {
  try {
    const { data } = await instance.put(`/cases/video/${videoCaseId}/like`)

    return { isSuccess: true, isLiked: data === 'liked' }
  } catch (error) {
    console.log('setVideoLike 에러', error)

    return { isSuccess: false, data: error.response.data.message }
  }
}
