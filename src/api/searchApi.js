import { VALTIO } from '../constants/valtio'
import { instance } from '.'
import _ from 'lodash'

export const searchApi = async (keyword, type = '', isNextPage = false) => {
  sessionStorage.setItem('searchValue', keyword)

  const params = {
    keyword,
    type,
    cursor: '',
    cursorId: '',
  }
  if (isNextPage) {
    params.cursor = VALTIO.SEARCH_RESULT.cursor
    params.cursorId = VALTIO.SEARCH_RESULT.cursorId
  }

  try {
    VALTIO.LOADING.isLoading = true
    const { data } = await instance.get(`/cases/search`, {
      params,
    })

    // console.log('data', data)
    if (isNextPage) {
      const { blogCases, videoCases, nextCursor, nextCursorId } = data
      if (type === 'blog') VALTIO.SEARCH_RESULT.blogCases.push(...blogCases)
      if (type === 'video') VALTIO.SEARCH_RESULT.videoCases.push(...videoCases)
      VALTIO.SEARCH_RESULT.cursor = nextCursor
      VALTIO.SEARCH_RESULT.cursorId = nextCursorId
    } else {
      const {
        blogCases,
        videoCases,
        nextCursor,
        nextCursorId,
        blogCaseCount,
        videoCaseCount,
        recommendedBlogCases,
        recommendedVideoCases,
        keywords,
      } = data
      VALTIO.SEARCH_RESULT.blogCaseCount = blogCaseCount
      VALTIO.SEARCH_RESULT.videoCaseCount = videoCaseCount
      VALTIO.SEARCH_RESULT.keywords = keywords || []
      VALTIO.SEARCH_RESULT.recommendedBlogCases = recommendedBlogCases || []
      VALTIO.SEARCH_RESULT.recommendedVideoCases = recommendedVideoCases || []
      VALTIO.SEARCH_RESULT.blogCases = blogCases
      VALTIO.SEARCH_RESULT.videoCases = videoCases
      VALTIO.SEARCH_RESULT.cursor = nextCursor
      VALTIO.SEARCH_RESULT.cursorId = nextCursorId
    }
    VALTIO.TYPE.type = type
    VALTIO.LOADING.isLoading = false

    return { isSuccess: true, message: 'success' }
  } catch (error) {
    console.log('search api 에러', error)
  }
}
