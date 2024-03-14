import { proxy } from 'valtio'

const legalCases = JSON.parse(sessionStorage.getItem('legalCases'))
const blogCases = JSON.parse(sessionStorage.getItem('blogCases'))
const videoCases = JSON.parse(sessionStorage.getItem('videoCases'))

export const recommandCaseState = proxy({
  blogCases: blogCases ?? [],
  legalCases: legalCases ?? [],
  videoCases: videoCases ?? [],
})
