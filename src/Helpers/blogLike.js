import { setBlogLike, setVideoLike } from '../api'
import { VALTIO } from '../constants/valtio'

const setBlogLikeHandler = async (blogId, valtio) => {
  const { isSuccess, isLiked } = await setBlogLike(blogId)

  if (isSuccess) {
    valtio.pickCases?.map(pickCase => {
      if (pickCase.id === blogId) {
        pickCase.isLiked = isLiked
        pickCase.likesCount = isLiked ? pickCase.likesCount + 1 : pickCase.likesCount - 1
      }
      return pickCase
    })

    valtio.blogCases?.map(blogCase => {
      if (blogCase.id === blogId) {
        blogCase.isLiked = isLiked
        blogCase.likesCount = isLiked ? blogCase.likesCount + 1 : blogCase.likesCount - 1
      }
      return blogCase
    })

    valtio.recommendedBlogCases?.map(blogCase => {
      if (blogCase.id === blogId) {
        blogCase.isLiked = isLiked
        blogCase.likesCount = isLiked ? blogCase.likesCount + 1 : blogCase.likesCount - 1
      }
      return blogCase
    })

    valtio.legalCases?.map(blogCase => {
      if (blogCase.id === blogId) {
        blogCase.isLiked = isLiked
        blogCase.likesCount = isLiked ? blogCase.likesCount + 1 : blogCase.likesCount - 1
      }
      return blogCase
    })
  }
}

const setVideoLikeHandler = async (videoId, valtio) => {
  const { isSuccess, isLiked } = await setVideoLike(videoId)

  if (isSuccess) {
    valtio.pickCases?.map(pickCase => {
      if (pickCase.id === videoId) {
        pickCase.isLiked = isLiked
        pickCase.likesCount = isLiked ? pickCase.likesCount + 1 : pickCase.likesCount - 1
      }
      return pickCase
    })

    valtio.videoCases?.map(videoCase => {
      if (videoCase.id === videoId) {
        videoCase.isLiked = isLiked
        videoCase.likesCount = isLiked ? videoCase.likesCount + 1 : videoCase.likesCount - 1
      }
      return videoCase
    })

    valtio.recommendedVideoCases?.map(videoCase => {
      if (videoCase.id === videoId) {
        videoCase.isLiked = isLiked
        videoCase.likesCount = isLiked ? videoCase.likesCount + 1 : videoCase.likesCount - 1
      }
      return videoCase
    })

    valtio.legalCases?.map(videoCase => {
      if (videoCase.id === videoId) {
        videoCase.isLiked = isLiked
        videoCase.likesCount = isLiked ? videoCase.likesCount + 1 : videoCase.likesCount - 1
      }
      return videoCase
    })
  }
}

export { setBlogLikeHandler, setVideoLikeHandler }
