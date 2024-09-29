import { proxy } from 'valtio'

const categories = JSON.parse(sessionStorage.getItem('categories')) ?? []

export const caseVideoState = proxy({
  subcategoryId: categories[0]?.subcategories[0].id,
  subcategoryName: categories[0]?.subcategories[0].subcategoryName || '',
  categoryId: categories[0]?.id || 1,
  categoryName: categories[0]?.categoryName || '',
  pickCases: [],
  videoCases: [],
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

export const detailVideoState = proxy({
  isDetail: false,
  id: 1,
  title: '',
  thumbnail: '',
  source: '',
  lawfirmName: '',
  lawyerName: '',
  lawyerEmail: '',
  lawyerContact: '',
  channelName: '',
  handleName: '',
  channelThumbnail: '',
  channelDescription: '',
  channelSource: '',
  subscriberCount: 0,
  isCertified: false,
  isLiked: false,
  likesCount: 0,
  recommended: 0,
  categoryId: 0,
  categoryName: '',
  subcategoryId: 0,
  subcategoryName: '',
  publishedAt: new Date(),
  tags: [],
  RecommendedVideoCase: [],
  //* ai추천
  aiCases: [],
  aiTags: [],
})
