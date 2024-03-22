import { VALTIO } from '../constants/valtio'
import instance from './instance'

export const setBlogLike = async blogId => {
  try {
    const { data } = await instance.put(`/cases/blog/${blogId}/like`)

    return { isSuccess: true, isLiked: data === 'liked' }
  } catch (error) {
    console.log('setBlogLike에러', error)

    return { isSuccess: false, data: error.response.data.message }
  }
}
