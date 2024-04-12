import { useEffect, useRef } from 'react'

const useInterval = (callback, delay, isClear) => {
  const savedCallback = useRef(null)

  useEffect(() => {
    savedCallback.current = callback
  }, [callback])

  useEffect(() => {
    const executeCallback = () => {
      savedCallback.current()
    }

    const timerId = setInterval(executeCallback, delay)

    if (isClear) clearInterval(timerId)

    return () => clearInterval(timerId)
  }, [isClear])
}

export default useInterval
