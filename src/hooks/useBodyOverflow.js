import { useEffect } from 'react'

const useBodyOverflow = condition => {
  useEffect(() => {
    if (condition) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'auto'
    }

    return () => {
      document.body.style.overflow = 'auto'
    }
  }, [condition])
}

export default useBodyOverflow
