//* react core

//* external
import styled from 'styled-components'
import { useSnapshot } from 'valtio'
import { useNavigate } from 'react-router-dom'

//* internal
import { BREAK_POINT, MAZE_COLOR, ROUTES } from '../../../constants'
import { Button } from '../../atoms'
import { VALTIO } from '../../../constants/valtio'
import { useMediaQuery } from '../../../hooks'

const SubCategory = ({ selectedCategory }) => {
  const { categories } = useSnapshot(VALTIO.CATEGOTY)

  const { isMobile } = useMediaQuery()

  const navigate = useNavigate()

  const handleSubCategoryClick = id => {
    navigate(ROUTES.CASE_LIST, { state: id })
    VALTIO.INPUT_VALUE_RESET.isReset = true
  }

  const getSubCategoriesByCategory = selectedCategory => {
    const category = categories.find(cat => cat.categoryName === selectedCategory)

    return category ? category.subcategories : []
  }

  const subCategories = getSubCategoriesByCategory(selectedCategory)

  return (
    <ContainerDiv>
      {subCategories.map(subCategory => (
        <Button
          style={{ padding: isMobile ? '8px 24px' : '12px 24px' }}
          border={isMobile && 'none'}
          key={subCategory.subcategoryName + subCategory.id}
          onClick={() => handleSubCategoryClick(subCategory.id)}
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
  border-radius: 16px;
  background-color: ${MAZE_COLOR.MAIN_GREEN_OPACITY};
  padding: 24px;

  @media (max-width: ${BREAK_POINT.MOBILE}px) {
    gap: 12px;
    padding: 12px;
  }
`
