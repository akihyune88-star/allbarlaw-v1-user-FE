import { proxy } from 'valtio'

export const searchResultState = proxy({
  blogCases: [],
  videoCases: [],
  cursor: '',
  cursorId: '',
})
