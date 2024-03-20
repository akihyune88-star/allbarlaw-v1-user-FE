import { proxy } from 'valtio'

export const loadingState = proxy({
  isLoading: false,
})
