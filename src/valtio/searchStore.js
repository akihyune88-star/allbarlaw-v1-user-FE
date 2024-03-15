import { proxy } from 'valtio'

export const searchValueState = proxy({
  searchValue: '',
})

export const inputFocusState = proxy({
  isInputFocused: true,
})

export const isSearchingState = proxy({
  isSearching: false,
})

export const inputValueResetState = proxy({
  isReset: false,
})
