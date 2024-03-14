import { VALTIO } from '../constants/valtio'
import instance from './instance'

export const getBlogVideoApi = async (subcategoryId, sort = 'viewCount') => {
  if (VALTIO.CASE_VIDEO.sort !== sort || subcategoryId !== VALTIO.CASE_VIDEO.subcategoryId) {
    VALTIO.CASE_VIDEO.cursor = ''
    VALTIO.CASE_VIDEO.cursorId = ''
  }
  try {
    const { data } = await instance.get(`/categories/${subcategoryId}/video`, {
      params: {
        sort,
        cursor: VALTIO.CASE_VIDEO.cursor,
        cursorId: VALTIO.CASE_VIDEO.cursorId,
      },
    })

    // 페이지네이션
    if (sort === VALTIO.CASE_VIDEO.sort && subcategoryId === VALTIO.CASE_VIDEO.subcategoryId) {
      const { videoCases, nextCursor, nextCursorId } = data
      VALTIO.CASE_VIDEO.blogCases.push(...videoCases)
      VALTIO.CASE_VIDEO.cursor = nextCursor
      VALTIO.CASE_VIDEO.cursorId = nextCursorId
    } else {
      const {
        sortedBy,
        subcategoryName,
        categoryId,
        videoCaseCount,
        nextCursor,
        nextCursorId,
        tags,
        pickCases,
        videoCases,
      } = data
      console.log('pickCases', pickCases)
      VALTIO.CASE_VIDEO.blogCases = videoCases
      VALTIO.CASE_VIDEO.pickCases = pickCases
      VALTIO.CASE_VIDEO.cursor = nextCursor
      VALTIO.CASE_VIDEO.cursorId = nextCursorId
      VALTIO.CASE_VIDEO.totalCaseCount = videoCaseCount
      VALTIO.CASE_VIDEO.sort = sortedBy
      VALTIO.CASE_VIDEO.tags = tags
      VALTIO.CASE_VIDEO.subcategoryId = subcategoryId
      VALTIO.CASE_VIDEO.subcategoryName = subcategoryName
      VALTIO.CASE_VIDEO.categoryId = categoryId

      const categories = JSON.parse(sessionStorage.getItem('categories'))
      VALTIO.CASE_VIDEO.categoryName = categories.find(category => category.id === categoryId).categoryName
    }

    return { isSuccess: true, message: 'success' }
  } catch (error) {
    console.log('getVideoApi에러', error)
  }
}
