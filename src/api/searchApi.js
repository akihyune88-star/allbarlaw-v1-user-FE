import { VALTIO } from '../constants/valtio'
import { instance } from '.'

export const searchApi = async (keyword, type = '', isNextPage = false) => {
  const params = {
    keyword,
    type,
    cursor: '',
    cursorId: '',
  }
  if (isNextPage) {
    params.cursor = VALTIO.SEARCH_RESULT.cursor
    params.cursorId = VALTIO.SEARCH_RESULT.cursorId
  } else if (keyword === VALTIO.SEARCH_VALUE.searchValue && type === VALTIO.TYPE.type && !isNextPage) return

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
      const { blogCases, videoCases, nextCursor, nextCursorId } = data
      if (type === 'blog') VALTIO.SEARCH_RESULT.blogCases = blogCases
      if (type === 'video') VALTIO.SEARCH_RESULT.videoCases = videoCases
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
