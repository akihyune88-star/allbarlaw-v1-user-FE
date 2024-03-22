import { proxy } from 'valtio'

export const searchResultState = proxy({
  blogCases: [],
  videoCases: [],
  cursor: '',
  cursorId: '',
  blogCaseCount: 0,
  videoCaseCount: 0,
  keywords: [],
  recommendedBlogCases: [],
  recommendedVideoCases: [],
})
