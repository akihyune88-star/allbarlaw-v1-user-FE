import { VALTIO } from '../constants/valtio'
import instance from './instance'

export const setBlogLike = async blogId => {
  try {
    const { data } = await instance.put(`/cases/blog/${blogId}/like`)

    VALTIO.CASE_LIST.pickCases.map(pickCase => {
      if (pickCase.id === blogId) {
        pickCase.isLiked = data === 'liked'
        pickCase.likesCount = data === 'liked' ? pickCase.likesCount + 1 : pickCase.likesCount - 1
      }
      return pickCase
    })

    VALTIO.CASE_LIST.blogCases.map(blogCase => {
      if (blogCase.id === blogId) {
        blogCase.isLiked = data === 'liked'
        blogCase.likesCount = data === 'liked' ? blogCase.likesCount + 1 : blogCase.likesCount - 1
      }
      return blogCase
    })

    return { isSuccess: true, data: { isLiked: data === 'liked' } }
  } catch (error) {
    console.log('setBlogLike에러', error)

    return { isSuccess: false, data: error.response.data.message }
  }
}
