import React from 'react'
import { useSearchParams } from 'react-router-dom'

const useGetListTitle = () => {
  const [searchParams, setSearchParams] = useSearchParams()

  const subcategories = JSON.parse(localStorage.getItem('subcategories'))
  const target = subcategories.find(item => item.id === Number(searchParams.get('category') ?? 1))

  return { categoryName: target.categoryName, subcategoryName: target.subcategoryName }
}

export default useGetListTitle
