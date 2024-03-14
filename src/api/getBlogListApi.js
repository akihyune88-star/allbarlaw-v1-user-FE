import { VALTIO } from '../constants/valtio'
import { instance } from '.'

export const getBlogListApi = async (subcategoryId, sort = 'viewCount') => {
  if (VALTIO.CASE_LIST.sort !== sort || subcategoryId !== VALTIO.CASE_LIST.subcategoryId) {
    VALTIO.CASE_LIST.cursor = ''
    VALTIO.CASE_LIST.cursorId = ''
  }
  try {
    const { data } = await instance.get(`/categories/${subcategoryId}/blog`, {
      params: {
        sort,
        cursor: VALTIO.CASE_LIST.cursor,
        cursorId: VALTIO.CASE_LIST.cursorId,
      },
    })

    // 페이지네이션
    if (sort === VALTIO.CASE_LIST.sort && subcategoryId === VALTIO.CASE_LIST.subcategoryId) {
      const { blogCases, nextCursor, nextCursorId } = data
      VALTIO.CASE_LIST.blogCases.push(...blogCases)
      VALTIO.CASE_LIST.cursor = nextCursor
      VALTIO.CASE_LIST.cursorId = nextCursorId
    } else {
      const {
        sortedBy,
        subcategoryName,
        categoryId,
        blogCaseCount,
        nextCursor,
        nextCursorId,
        tags,
        pickCases,
        blogCases,
      } = data
      VALTIO.CASE_LIST.blogCases = blogCases
      VALTIO.CASE_LIST.pickCases = pickCases
      VALTIO.CASE_LIST.cursor = nextCursor
      VALTIO.CASE_LIST.cursorId = nextCursorId
      VALTIO.CASE_LIST.totalCaseCount = blogCaseCount
      VALTIO.CASE_LIST.sort = sortedBy
      VALTIO.CASE_LIST.tags = tags
      VALTIO.CASE_LIST.subcategoryId = subcategoryId
      VALTIO.CASE_LIST.subcategoryName = subcategoryName
      VALTIO.CASE_LIST.categoryId = categoryId

      const categories = JSON.parse(sessionStorage.getItem('categories'))
      VALTIO.CASE_LIST.categoryName = categories.find(category => category.id === categoryId).categoryName
    }

    return { isSuccess: true, message: 'success' }
  } catch (error) {
    console.log('getBlogListApi에러', error)
  }
}
