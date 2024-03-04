//* react core

//* external
import styled from 'styled-components'

//* internal
import { CATEGORY } from '../../../constants'
import { CategoryGridItem } from '../../atoms'

const WebCategoryGrid = ({ selectedCategory, onCategoryChange }) => {
  return (
    <GridContainer>
      {CATEGORY.map((item, index) => (
        <CategoryGridItem
          key={index}
          name={item.category}
          selectedCategory={selectedCategory}
          onCategoryChange={onCategoryChange}
        />
      ))}
    </GridContainer>
  )
}

export default WebCategoryGrid

const GridContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  grid-template-rows: repeat(2, auto);
  gap: 36px 12px;
`
