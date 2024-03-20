import { proxy } from 'valtio'

export const searchResultState = proxy({
  blogCases: [],
  videoCases: [],
  cursor: '',
  cursorId: '',
  //* TODO: 총 검색 결과 수, 추천 키워드, 추천 사례 등을 추가해야 함
})
