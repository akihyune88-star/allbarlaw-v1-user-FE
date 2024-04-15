import { VALTIO } from '../constants/valtio'

export const setHistory = (type, pathname, title) => {
  if (!title) return
  const history = JSON.parse(localStorage.getItem('history'))
  const newHistory = history?.filter(({ pathname: path }) => path !== pathname)

  if (newHistory) {
    localStorage.setItem('history', JSON.stringify([...newHistory, { type, pathname, title }].slice(-5)))
    VALTIO.HISTORY.history = [...newHistory, { type, pathname, title }].slice(-5)
  } else {
    localStorage.setItem('history', JSON.stringify([{ type, pathname, title }]))
    VALTIO.HISTORY.history.push({ type, pathname, title })
  }
}
