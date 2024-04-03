import { VALTIO } from '../constants/valtio'

const modalOpen = (Component, props) => {
  VALTIO.MODAL.openedModals.push({ Component, props })
}

const modalClose = Component => {
  const modals = VALTIO.MODAL.openedModals

  VALTIO.MODAL.openedModals = modals.filter(modal => {
    return modal.Component !== Component
  })
}

const modalCloseAll = () => {
  VALTIO.MODAL.openedModals = []
}

export { modalOpen, modalClose, modalCloseAll }
