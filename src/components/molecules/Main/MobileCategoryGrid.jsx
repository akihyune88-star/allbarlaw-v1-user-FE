//* react core
import { Fragment, useState } from 'react'

//* external
import styled from 'styled-components'

//* internal
import { CATEGORY } from '../../../constants'
import { CategoryGridItem } from '../../atoms'
import { SubCategory } from '../../molecules'

const MobileCategoryGrid = ({ selectedCategory, onCategoryChange, selectedSubCategory, onSubCategoryChange }) => {
  const [currentPage, setCurrentPage] = useState(1)
  const ITEMS_PER_PAGE = 8

  const visibleItems = CATEGORY.slice(0, currentPage * ITEMS_PER_PAGE)

  const handleLoadMore = () => {
    setCurrentPage(currentPage + 1)
  }

  return (
    <GridContainerDiv>
      {visibleItems.map((category, index) => (
        <Fragment key={index}>
          <CategoryGridItem
            name={category.category}
            selectedCategory={selectedCategory}
            onClick={() => onCategoryChange(category.category)}
          />
          {selectedCategory === category.category && (
            <SubCategoryContainer $index={index}>
              <SubCategory
                selectedCategory={selectedCategory}
                selectedSubCategory={selectedSubCategory}
                onSubCategoryChange={onSubCategoryChange}
              />
            </SubCategoryContainer>
          )}
        </Fragment>
      ))}
      {CATEGORY.length > currentPage * ITEMS_PER_PAGE && <CategoryGridItem name={'더보기'} onClick={handleLoadMore} />}
    </GridContainerDiv>
  )
}

export default MobileCategoryGrid

const GridContainerDiv = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  grid-template-rows: repeat(4, auto);
  gap: 36px 12px;
  width: 100%;
`

const SubCategoryContainer = styled.div`
  grid-column: 1 / 4;
  /* grid-row: 3/4; */
  grid-row: ${({ $index }) => ($index / 3 + 1) / 4};
`
