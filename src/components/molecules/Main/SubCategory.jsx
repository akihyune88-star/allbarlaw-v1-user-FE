//* react core

//* external
import styled from 'styled-components'
import { useSnapshot } from 'valtio'

//* internal
import { BREAK_POINT, MAZE_COLOR } from '../../../constants'
import { Button } from '../../atoms'
import { VALTIO } from '../../../constants/valtio'

const SubCategory = ({ selectedCategory, selectedSubCategory, onSubCategoryChange }) => {
  //* TODO : 클릭하면 해당 카테고리/서브 카테고리에 맞는 사례 모음 페이지로 이동해야 함
  const { categories } = useSnapshot(VALTIO.CATEGOTY)

  const getSubCategoriesByCategory = selectedCategory => {
    const category = categories.find(cat => cat.categoryName === selectedCategory)

    return category ? category.subcategories : []
  }

  const subCategories = getSubCategoriesByCategory(selectedCategory)

  return (
    <ContainerDiv>
      {subCategories.map(subCategory => (
        <Button
          key={subCategory.subcategoryName + subCategory.id}
          onClick={() => onSubCategoryChange(subCategory.subcategoryName)}
          selected={selectedSubCategory === subCategory.subcategoryName}
        >
          {subCategory.subcategoryName}
        </Button>
      ))}
    </ContainerDiv>
  )
}

export default SubCategory

const ContainerDiv = styled.div`
  width: 100%;
  display: flex;
  flex-wrap: wrap;
  gap: 16px;

  @media (max-width: ${BREAK_POINT.MOBILE}px) {
    gap: 12px;
    border-radius: 16px;
    background-color: ${MAZE_COLOR.GREY50};
    padding: 12px;
  }
`
