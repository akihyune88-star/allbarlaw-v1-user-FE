import { proxy } from 'valtio'

export const searchValueState = proxy({
  searchValue: '',
})

//* 검색 페이지 모바일 버전에서만 사용하는 상태
export const inputFocusState = proxy({
  isInputFocused: true,
})

//* 검색 페이지 웹 버전에서만 사용하는 상태
export const isSearchingState = proxy({
  isSearching: false,
})

export const inputValueResetState = proxy({
  isReset: false,
})

export const typeState = proxy({
  type: 'none',
})
