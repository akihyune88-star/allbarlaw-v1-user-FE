import { proxy } from 'valtio'

export const modalStore = proxy({
  openedModals: [],
})
