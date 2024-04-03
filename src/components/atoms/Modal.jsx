import { useLocation } from 'react-router-dom'
import { useSnapshot } from 'valtio'
import { VALTIO } from '../../constants/valtio'
import { modalClose, modalCloseAll } from '../../Helpers'
import { useEffect } from 'react'

const Modals = () => {
  const { pathname } = useLocation()
  const { openedModals } = useSnapshot(VALTIO.MODAL)

  useEffect(() => {
    window.addEventListener('popstate', modalCloseAll)

    return () => {
      window.removeEventListener('popstate', modalCloseAll)
    }
  }, [pathname])

  return openedModals.map((modal, index) => {
    const { Component, props = {} } = modal

    const onClose = () => {
      modalClose(Component)
    }

    return <Component {...props} key={index} onClose={onClose} />
  })
}

export default Modals
