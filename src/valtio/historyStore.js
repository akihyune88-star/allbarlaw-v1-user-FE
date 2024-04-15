import { proxy } from 'valtio'

export const historyState = proxy({
  history: JSON.parse(localStorage.getItem('history')) ?? [],
})
