const useGetCategory = () => {
  const subCategoryId = sessionStorage.getItem('subCategoryId')
  const categoryId = sessionStorage.getItem('categoryId')

  return { subCategoryId, categoryId }
}

export default useGetCategory
