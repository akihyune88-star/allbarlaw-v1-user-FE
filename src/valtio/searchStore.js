import { proxy } from 'valtio'

const LocalSearchValue = sessionStorage.getItem('searchValue')
export const searchValueState = proxy({
  searchValue: LocalSearchValue || '재산범죄',
})

//* 검색 페이지 모바일 버전에서만 사용하는 상태
export const inputFocusState = proxy({
  isInputFocused: false,
})

//* 검색 페이지 웹 버전에서만 사용하는 상태
export const isSearchingState = proxy({
  isSearching: false,
})

export const typeState = proxy({
  type: 'none',
})
