//* external
import { VITE_APP_BACKEND_URL } from '@env'
//* internal
import axios from 'axios'

const instance = axios.create({
  baseURL: VITE_APP_BACKEND_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

instance.interceptors.request.use(
  config => {
    return config
  },
  error => {
    console.log(error)

    return Promise.reject(error)
  }
)

instance.interceptors.response.use(
  response => {
    return response
  },
  error => {
    console.log(error)
    return Promise.reject(error)
  }
)

export default instance
