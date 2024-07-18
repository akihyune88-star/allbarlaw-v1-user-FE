import instance from './instance'
import getInitApi from './getInitApi'
import { getBlogListApi, getAllBlogListApi, getRecommendedBlogApi } from './getBlogListApi'
import { getBlogVideoApi, getAllBlogVideoApi, getRecommendedVideoApi } from './getBlogVideoApi'
import { getBlogDetailApi } from './getBlogDetailApi'
import { getVideoDetailApi } from './getVideoDetailApi'
import { setBlogLike } from './setBlogLike'
import { setVideoLike } from './setVideoLike'
import { searchApi } from './searchApi'

export {
  instance,
  getInitApi,
  getBlogListApi,
  getBlogVideoApi,
  getBlogDetailApi,
  getVideoDetailApi,
  setBlogLike,
  setVideoLike,
  searchApi,
  getAllBlogListApi,
  getAllBlogVideoApi,
  getRecommendedBlogApi,
  getRecommendedVideoApi,
}
