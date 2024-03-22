import { setBlogLike, setVideoLike } from '../api'
import { VALTIO } from '../constants/valtio'

const setBlogLikeHandler = async blogId => {
  const { isSuccess, isLiked } = await setBlogLike(blogId)

  if (isSuccess) {
    VALTIO.CASE_LIST.pickCases.map(pickCase => {
      if (pickCase.id === blogId) {
        pickCase.isLiked = isLiked
        pickCase.likesCount = isLiked ? pickCase.likesCount + 1 : pickCase.likesCount - 1
      }
      return pickCase
    })

    VALTIO.CASE_LIST.blogCases.map(blogCase => {
      if (blogCase.id === blogId) {
        blogCase.isLiked = isLiked
        blogCase.likesCount = isLiked ? blogCase.likesCount + 1 : blogCase.likesCount - 1
      }
      return blogCase
    })
  }
}

const setVideoLikeHandler = async videoId => {
  const { isSuccess, isLiked } = await setVideoLike(videoId)

  if (isSuccess) {
    VALTIO.CASE_VIDEO.pickCases.map(pickCase => {
      if (pickCase.id === videoId) {
        pickCase.isLiked = isLiked
        pickCase.likesCount = isLiked ? pickCase.likesCount + 1 : pickCase.likesCount - 1
      }
      return pickCase
    })

    VALTIO.CASE_VIDEO.blogCases.map(blogCase => {
      if (blogCase.id === videoId) {
        blogCase.isLiked = isLiked
        blogCase.likesCount = isLiked ? blogCase.likesCount + 1 : blogCase.likesCount - 1
      }
      return blogCase
    })
  }
}

export { setBlogLikeHandler, setVideoLikeHandler }
