//* react core

//* external
import styled from 'styled-components'

//* internal
import { BREAK_POINT, CATEGORY, MAZE_COLOR } from '../../../constants'
import { Button } from '../../atoms'

const SubCategory = ({ selectedCategory, selectedSubCategory, onSubCategoryChange }) => {
  const getSubCategoriesByCategory = selectedCategory => {
    const category = CATEGORY.find(cat => cat.categoryName === selectedCategory)

    return category ? category.subCategories : []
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
