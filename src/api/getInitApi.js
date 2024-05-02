import { VALTIO } from '../constants/valtio'
import { instance } from './'

const getInitApi = async () => {
  try {
    const { data } = await instance.get('/initialize')
    const { blogCases, categories, keyword, legalCases, videoCases, ads } = data
    VALTIO.CATEGOTY.categories = categories
    VALTIO.CATEGOTY.keyword = keyword
    VALTIO.CATEGOTY.subcategories = categories.reduce((acc, cur) => {
      const newSubcategories = cur.subcategories.map(item => ({ ...item, categoryName: cur.categoryName }))
      return acc.concat(newSubcategories)
    }, [])
    VALTIO.CATEGOTY.ads = ads

    VALTIO.RECOMMAND_CASE.blogCases = blogCases
    VALTIO.RECOMMAND_CASE.legalCases = legalCases
    VALTIO.RECOMMAND_CASE.videoCases = videoCases

    VALTIO.CASE_LIST.subcategoryId = categories[0].subcategories[0].id
    VALTIO.CASE_LIST.subcategoryName = categories[0].subcategories[0].subcategoryName
    VALTIO.CASE_LIST.categoryId = categories[0].id
    VALTIO.CASE_LIST.categoryName = categories[0].categoryName

    sessionStorage.setItem('categories', JSON.stringify(categories))
    sessionStorage.setItem('legalCases', JSON.stringify(legalCases))
    sessionStorage.setItem('blogCases', JSON.stringify(blogCases))
    sessionStorage.setItem('videoCases', JSON.stringify(videoCases))
    sessionStorage.setItem('ads', JSON.stringify(ads))

    return { isSuccess: true, message: 'success' }
  } catch (error) {
    console.log('getInit에러', error)
  }
}

export default getInitApi
