import { VALTIO } from '../constants/valtio'
import { instance } from '.'

//* 추천순
export const getRecommendedBlogApi = async (subcategoryId = 0, isNextPage = false) => {
  try {
    const queryURL = `&page=${VALTIO.CASE_LIST.page}&seed=${VALTIO.CASE_LIST.seed}&endPage=${VALTIO.CASE_LIST.endPage}`
    const queryParams = [!!subcategoryId ? `subcategoryId=${subcategoryId}` : '', isNextPage ? queryURL : '']
      .filter(Boolean)
      .join('&')

    const { data } = await instance.get(`/categories/blog/recommended${queryParams ? '?' + queryParams : ''}`)

    VALTIO.CASE_LIST.sort = 'recommended'

    if (isNextPage) {
      const { blogCases, page, tags } = data
      VALTIO.CASE_LIST.blogCases.push(...blogCases)
      VALTIO.CASE_LIST.page = page + 1

      const newTags = new Set([...VALTIO.CASE_LIST.tags, ...tags])
      VALTIO.CASE_LIST.tags = [...newTags]
    } else {
      const {
        subcategoryId = 0,
        subcategoryName,
        categoryId,
        blogCaseCount,
        tags,
        blogCases,
        page,
        seed,
        endPage,
        aiCases,
        aiTags,
        expand,
      } = data
      VALTIO.CASE_LIST.blogCases = blogCases
      VALTIO.CASE_LIST.totalCaseCount = blogCaseCount
      VALTIO.CASE_LIST.tags = tags
      VALTIO.CASE_LIST.page = page + 1
      VALTIO.CASE_LIST.seed = seed
      VALTIO.CASE_LIST.endPage = endPage
      VALTIO.CASE_LIST.aiCases = aiCases
      VALTIO.CASE_LIST.aiTags = aiTags
      VALTIO.CASE_LIST.expand = expand

      //* '전체'는 subcategoryId가 없음
      if (!!subcategoryId) {
        VALTIO.CASE_LIST.subcategoryId = subcategoryId
        VALTIO.CASE_LIST.subcategoryName = subcategoryName
        VALTIO.CASE_LIST.categoryId = categoryId

        const categories = JSON.parse(sessionStorage.getItem('categories'))
        VALTIO.CASE_LIST.categoryName = categories.find(category => category.id === categoryId).categoryName
      } else {
        VALTIO.CASE_LIST.subcategoryId = 0
        VALTIO.CASE_LIST.subcategoryName = ''
        VALTIO.CASE_LIST.categoryId = 0
        VALTIO.CASE_LIST.categoryName = '전체'
      }
    }

    return { isSuccess: true, message: 'success' }
  } catch (error) {
    console.log('getRecommendedBlogApi 에러', error)
  }
}

//* 공감순, 최신순
export const getBlogListApi = async (subcategoryId, sort, isNextPage = false) => {
  const params = {
    sort,
    cursor: '',
    cursorId: '',
    order: 'DESC',
  }
  if (isNextPage) {
    params.cursor = VALTIO.CASE_LIST.cursor
    params.cursorId = VALTIO.CASE_LIST.cursorId
  }
  // 동일요청 방지
  else if (subcategoryId === VALTIO.CASE_LIST.subcategoryId && sort === VALTIO.CASE_LIST.sort && !isNextPage) {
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
        aiCases,
        aiTags,
        expand,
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
      VALTIO.CASE_LIST.aiCases = aiCases
      VALTIO.CASE_LIST.aiTags = aiTags
      VALTIO.CASE_LIST.expand = expand

      const categories = JSON.parse(sessionStorage.getItem('categories'))
      VALTIO.CASE_LIST.categoryName = categories.find(category => category.id === categoryId).categoryName
    }
    return { isSuccess: true, message: 'success' }
  } catch (error) {
    console.log('getBlogListApi에러', error)
  }
}

export const getAllBlogListApi = async (sort = 'latest', isNextPage = false) => {
  const params = {
    sort,
    cursor: '',
    cursorId: '',
    order: 'DESC',
  }
  if (isNextPage) {
    params.cursor = VALTIO.CASE_LIST.cursor
    params.cursorId = VALTIO.CASE_LIST.cursorId
  }
  // 동일요청 방지
  else if (sort === VALTIO.CASE_LIST.sort && !isNextPage) {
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
      const { sortedBy, blogCaseCount, nextCursor, nextCursorId, tags, blogCases, aiCases, aiTags, expand } = data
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
      VALTIO.CASE_LIST.aiCases = aiCases
      VALTIO.CASE_LIST.aiTags = aiTags
      VALTIO.CASE_LIST.expand = expand
    }
    return { isSuccess: true, message: 'success' }
  } catch (error) {
    console.log('getAllBlogListApi 에러', error)
  }
}
