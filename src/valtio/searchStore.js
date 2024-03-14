import { proxy } from 'valtio'

export const searchValueState = proxy({
  searchValue: '',
})

export const inputFocusState = proxy({
  isInputFocused: true,
})
