import { VALTIO } from '../constants/valtio'
import instance from './instance'

export const getBlogDetailApi = async blogCaseId => {
  try {
    const { data } = await instance.get(`/cases/blog/${blogCaseId}`)

    Object.entries(data).map(([key, value]) => {
      VALTIO.DETAIL_CASE[key] = value
    })

    return { isSuccess: true }
  } catch (error) {
    console.log('getBlogDetailApi error', error)

    return { isSuccess: false }
  }
}
