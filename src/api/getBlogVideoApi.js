import { VALTIO } from '../constants/valtio'
import instance from './instance'

//* 추천순
export const getRecommendedVideoApi = async (subcategoryId = 0, isNextPage = false) => {
  try {
    const queryURL = `&page=${VALTIO.CASE_VIDEO.page}&seed=${VALTIO.CASE_VIDEO.seed}&endPage=${VALTIO.CASE_VIDEO.endPage}`
    const queryParams = [!!subcategoryId ? `subcategoryId=${subcategoryId}` : '', isNextPage ? queryURL : '']
      .filter(Boolean)
      .join('&')

    const { data } = await instance.get(`/categories/video/recommended${queryParams ? '?' + queryParams : ''}`)

    VALTIO.CASE_VIDEO.sort = 'recommended'

    if (isNextPage) {
      const { videoCases, page, tags } = data
      VALTIO.CASE_VIDEO.videoCases.push(...videoCases)
      VALTIO.CASE_VIDEO.page = page + 1

      const newTags = new Set([...VALTIO.CASE_VIDEO.tags, ...tags])
      VALTIO.CASE_VIDEO.tags = [...newTags]
    } else {
      const {
        subcategoryId,
        subcategoryName,
        categoryId,
        videoCaseCount,
        tags,
        videoCases,
        page,
        seed,
        endPage,
        aiCases,
        aiTags,
        expand,
      } = data
      VALTIO.CASE_VIDEO.videoCases = videoCases
      VALTIO.CASE_VIDEO.totalCaseCount = videoCaseCount
      VALTIO.CASE_VIDEO.tags = tags
      VALTIO.CASE_VIDEO.page = page + 1
      VALTIO.CASE_VIDEO.seed = seed
      VALTIO.CASE_VIDEO.endPage = endPage
      VALTIO.CASE_VIDEO.aiCases = aiCases
      VALTIO.CASE_VIDEO.aiTags = aiTags
      VALTIO.CASE_VIDEO.expand = expand

      //* '전체'는 subcategoryId가 없음
      if (!!subcategoryId) {
        VALTIO.CASE_VIDEO.subcategoryId = subcategoryId
        VALTIO.CASE_VIDEO.subcategoryName = subcategoryName
        VALTIO.CASE_VIDEO.categoryId = categoryId

        const categories = JSON.parse(sessionStorage.getItem('categories'))
        VALTIO.CASE_VIDEO.categoryName = categories.find(category => category.id === categoryId).categoryName
      } else {
        // VALTIO.CASE_VIDEO.subcategoryId = 0
        VALTIO.CASE_VIDEO.subcategoryName = ''
        VALTIO.CASE_VIDEO.categoryId = 0
        VALTIO.CASE_VIDEO.categoryName = '전체'
      }
    }

    return { isSuccess: true, message: 'success' }
  } catch (error) {
    console.log('getRecommendedVideoApi 에러', error)
  }
}

//* 공감순, 최신순
export const getBlogVideoApi = async (subcategoryId, sort, isNextPage = false) => {
  const params = {
    sort,
    cursor: '',
    cursorId: '',
    order: 'DESC',
  }
  if (isNextPage) {
    params.cursor = VALTIO.CASE_VIDEO.cursor
    params.cursorId = VALTIO.CASE_VIDEO.cursorId
  }
  // 동일요청 방지
  else if (subcategoryId === VALTIO.CASE_VIDEO.subcategoryId && sort === VALTIO.CASE_VIDEO.sort && !isNextPage) {
    return
  }

  try {
    VALTIO.CASE_VIDEO.order = params.order

    const { data } = await instance.get(`/categories/${subcategoryId}/video`, {
      params,
    })

    // 페이지네이션
    if (isNextPage) {
      const { videoCases, nextCursor, nextCursorId, tags } = data
      VALTIO.CASE_VIDEO.videoCases.push(...videoCases)
      VALTIO.CASE_VIDEO.cursor = nextCursor
      VALTIO.CASE_VIDEO.cursorId = nextCursorId

      const newTags = new Set([...VALTIO.CASE_VIDEO.tags, ...tags])
      VALTIO.CASE_VIDEO.tags = [...newTags]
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
        aiCases,
        aiTags,
        expand,
      } = data
      VALTIO.CASE_VIDEO.videoCases = videoCases
      VALTIO.CASE_VIDEO.pickCases = pickCases
      VALTIO.CASE_VIDEO.cursor = nextCursor
      VALTIO.CASE_VIDEO.cursorId = nextCursorId
      VALTIO.CASE_VIDEO.totalCaseCount = videoCaseCount
      VALTIO.CASE_VIDEO.sort = sortedBy
      VALTIO.CASE_VIDEO.tags = tags
      VALTIO.CASE_VIDEO.subcategoryId = subcategoryId
      VALTIO.CASE_VIDEO.subcategoryName = subcategoryName
      VALTIO.CASE_VIDEO.categoryId = categoryId
      VALTIO.CASE_VIDEO.aiCases = aiCases
      VALTIO.CASE_VIDEO.aiTags = aiTags
      VALTIO.CASE_VIDEO.expand = expand

      const categories = JSON.parse(sessionStorage.getItem('categories'))
      VALTIO.CASE_VIDEO.categoryName = categories.find(category => category.id === categoryId).categoryName
    }

    return { isSuccess: true, message: 'success' }
  } catch (error) {
    console.log('getVideoApi에러', error)
  }
}

export const getAllBlogVideoApi = async (sort = 'latest', isNextPage = false) => {
  const params = {
    sort,
    cursor: '',
    cursorId: '',
    order: 'DESC',
  }
  if (isNextPage) {
    params.cursor = VALTIO.CASE_VIDEO.cursor
    params.cursorId = VALTIO.CASE_VIDEO.cursorId
  }
  // 동일요청 방지
  else if (sort === VALTIO.CASE_VIDEO.sort && !isNextPage) {
    return
  }

  try {
    VALTIO.CASE_VIDEO.order = params.order

    const { data } = await instance.get(`/categories/video`, {
      params,
    })

    // 페이지네이션
    if (isNextPage) {
      const { videoCases, nextCursor, nextCursorId, tags } = data
      VALTIO.CASE_VIDEO.videoCases.push(...videoCases)
      VALTIO.CASE_VIDEO.cursor = nextCursor
      VALTIO.CASE_VIDEO.cursorId = nextCursorId

      const newTags = new Set([...VALTIO.CASE_VIDEO.tags, ...tags])
      VALTIO.CASE_VIDEO.tags = [...newTags]
    } else {
      const { sortedBy, videoCaseCount, nextCursor, nextCursorId, tags, videoCases, aiCases, aiTags, expand } = data
      VALTIO.CASE_VIDEO.videoCases = videoCases
      VALTIO.CASE_VIDEO.cursor = nextCursor
      VALTIO.CASE_VIDEO.cursorId = nextCursorId
      VALTIO.CASE_VIDEO.totalCaseCount = videoCaseCount
      VALTIO.CASE_VIDEO.sort = sortedBy
      VALTIO.CASE_VIDEO.tags = tags
      VALTIO.CASE_VIDEO.subcategoryId = 0
      VALTIO.CASE_VIDEO.subcategoryName = ''
      VALTIO.CASE_VIDEO.categoryId = 0
      VALTIO.CASE_VIDEO.categoryName = '전체'
      VALTIO.CASE_VIDEO.aiCases = aiCases
      VALTIO.CASE_VIDEO.aiTags = aiTags
      VALTIO.CASE_VIDEO.expand = expand
    }
    return { isSuccess: true, message: 'success' }
  } catch (error) {
    console.log('getAllVideoListApi 에러', error)
  }
}
