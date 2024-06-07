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
  // latest, likesCount, recommended
  sort: '',
  totalCaseCount: 0,
  tags: [],
})

export const detailCaseState = proxy({
  id: 0,
  title: '',
  source: '',
  aiContent: '',
  originalContentLength: 0,
  thumbnail: '',
  lawfirmName: '',
  lawyerName: '',
  lawyerContact: '',
  lawyerEmail: '',
  isCertified: false,
  isLiked: false,
  likesCount: 0,
  recommended: 0,
  categoryId: 0,
  categoryName: '',
  subcategoryId: 0,
  subcategoryName: '',
  tags: [],
  publishedAt: '',
  order: 'DESC',
})
