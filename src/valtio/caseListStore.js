import { proxy } from 'valtio'

const categories = JSON.parse(sessionStorage.getItem('categories')) ?? []
const fontSize = JSON.parse(localStorage.getItem('fontSize')) ?? 1

export const caseListState = proxy({
  subcategoryId: categories[0]?.subcategories[0]?.id,
  subcategoryName: '',
  categoryId: categories[0]?.id || 1,
  categoryName: '전체',
  pickCases: [],
  blogCases: [],
  cursor: '',
  cursorId: '',
  // latest, likesCount, recommended
  sort: 'recommended',
  totalCaseCount: 0,
  tags: [],
  order: 'DESC',
  page: 0,
  endPage: 0,
  seed: 0,
  //* ai추천
  aiCases: [],
  aiTags: [],
  expand: false,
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
  fontSize: fontSize,
  //* ai추천
  aiCases: [],
  aiTags: [],
})
