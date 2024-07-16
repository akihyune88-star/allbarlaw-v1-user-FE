import { VALTIO } from '../constants/valtio'
import { instance } from '.'

export const getBlogListApi = async (subcategoryId, sort = 'recommended', isNextPage = false) => {
  const params = {
    sort,
    cursor: '',
    cursorId: '',
    // order: VALTIO.CASE_LIST.order,
    order: 'DESC',
  }
  if (isNextPage) {
    params.cursor = VALTIO.CASE_LIST.cursor
    params.cursorId = VALTIO.CASE_LIST.cursorId
  }
  // 동일요청 방지(추천순 제외. 추천순은 클릭할 때마다 랜덤으로 보여지도록 해야함)
  else if (
    sort !== 'recommended' &&
    subcategoryId === VALTIO.CASE_LIST.subcategoryId &&
    sort === VALTIO.CASE_LIST.sort &&
    !isNextPage
  ) {
    // params.order = VALTIO.CASE_LIST.order === 'ASC' ? 'DESC' : 'ASC'
    return
  }

  try {
    VALTIO.CASE_LIST.order = params.order

    const { data } = await instance.get(`/categories/${subcategoryId}/blog`, {
      params,
    })

    // 페이지네이션
    if (isNextPage) {
      const { blogCases, nextCursor, nextCursorId, tags } = data
      VALTIO.CASE_LIST.blogCases.push(...blogCases)
      VALTIO.CASE_LIST.cursor = nextCursor
      VALTIO.CASE_LIST.cursorId = nextCursorId

      const newTags = new Set([...VALTIO.CASE_LIST.tags, ...tags])
      VALTIO.CASE_LIST.tags = [...newTags]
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

export const getAllBlogListApi = async (sort = 'latest', isNextPage = false, isFirstTime = false) => {
  const params = {
    sort,
    cursor: '',
    cursorId: '',
    // order: VALTIO.CASE_LIST.order,
    order: 'DESC',
  }
  if (isNextPage) {
    params.cursor = VALTIO.CASE_LIST.cursor
    params.cursorId = VALTIO.CASE_LIST.cursorId
  }
  // 동일요청 방지
  else if (sort === VALTIO.CASE_LIST.sort && !isNextPage) {
    // params.order = isFirstTime || VALTIO.CASE_LIST.order === 'ASC' ? 'DESC' : 'ASC'
    return
  }

  try {
    VALTIO.CASE_LIST.order = params.order

    const { data } = await instance.get(`/categories/blog`, {
      params,
    })

    // 페이지네이션
    if (isNextPage) {
      const { blogCases, nextCursor, nextCursorId, tags } = data
      VALTIO.CASE_LIST.blogCases.push(...blogCases)
      VALTIO.CASE_LIST.cursor = nextCursor
      VALTIO.CASE_LIST.cursorId = nextCursorId

      const newTags = new Set([...VALTIO.CASE_LIST.tags, ...tags])
      VALTIO.CASE_LIST.tags = [...newTags]
    } else {
      const { sortedBy, blogCaseCount, nextCursor, nextCursorId, tags, blogCases } = data
      VALTIO.CASE_LIST.blogCases = blogCases
      VALTIO.CASE_LIST.cursor = nextCursor
      VALTIO.CASE_LIST.cursorId = nextCursorId
      VALTIO.CASE_LIST.totalCaseCount = blogCaseCount
      VALTIO.CASE_LIST.sort = sortedBy
      VALTIO.CASE_LIST.tags = tags
      VALTIO.CASE_LIST.subcategoryId = 0
      VALTIO.CASE_LIST.subcategoryName = ''
      VALTIO.CASE_LIST.categoryId = 0

      VALTIO.CASE_LIST.categoryName = '전체'
    }
    return { isSuccess: true, message: 'success' }
  } catch (error) {
    console.log('getAllBlogListApi 에러', error)
  }
}
