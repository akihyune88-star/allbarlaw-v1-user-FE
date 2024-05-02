import { proxy } from 'valtio'

const categories = JSON.parse(sessionStorage.getItem('categories'))
export const categoryState = proxy({
  keyword: [],
  categories: categories ?? [],
  subcategories: categories
    ? categories.reduce((acc, cur) => {
        const newSubcategories = cur.subcategories.map(item => ({ ...item, categoryName: cur.categoryName }))
        return acc.concat(newSubcategories)
      }, [])
    : [],
  ads: [],
})
