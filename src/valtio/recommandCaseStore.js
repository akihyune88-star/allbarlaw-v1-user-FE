import { proxy } from 'valtio'

export const recommandCaseState = proxy({
  blogCases: [],
  legalCases: [],
  videoCases: [],
})
