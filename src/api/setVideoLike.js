import { VALTIO } from '../constants/valtio'
import instance from './instance'

export const setVideoLike = async videoCaseId => {
  try {
    const { data } = await instance.put(`/cases/video/${videoCaseId}/like`)

    VALTIO.CASE_VIDEO.pickCases.map(pickCase => {
      if (pickCase.id === videoCaseId) {
        pickCase.isLiked = data === 'liked'
        pickCase.likesCount = data === 'liked' ? pickCase.likesCount + 1 : pickCase.likesCount - 1
      }
      return pickCase
    })

    VALTIO.CASE_VIDEO.blogCases.map(blogCase => {
      if (blogCase.id === videoCaseId) {
        blogCase.isLiked = data === 'liked'
        blogCase.likesCount = data === 'liked' ? blogCase.likesCount + 1 : blogCase.likesCount - 1
      }
      return blogCase
    })

    return { isSuccess: true, data: { isLiked: data === 'liked' } }
  } catch (error) {
    console.log('setVideoLike 에러', error)

    return { isSuccess: false, data: error.response.data.message }
  }
}
