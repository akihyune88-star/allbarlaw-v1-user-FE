import { proxy } from 'valtio'

const categories = JSON.parse(sessionStorage.getItem('categories')) ?? []

export const caseListState = proxy({
  subcategoryId: categories[0]?.subcategories[0]?.id,
  subcategoryName: categories[0]?.subcategories[0]?.subcategoryName || '',
  categoryId: categories[0]?.id || 1,
  categoryName: categories[0]?.categoryName || '',
  pickCases: [],
  blogCases: [],
  cursor: '',
  cursorId: '',
  // latest, likesCount, viewCount
  sort: '',
  totalCaseCount: 0,
  tags: [],
})
