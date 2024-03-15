//* react core
import { Fragment, useState } from 'react'

//* external
import styled from 'styled-components'
import { useSnapshot } from 'valtio'

//* internal
import { CategoryGridItem } from '../../atoms'
import { SubCategory } from '../../molecules'
import { VALTIO } from '../../../constants/valtio'

const MobileCategoryGrid = ({ selectedCategory, onCategoryChange, selectedSubCategory, onSubCategoryChange }) => {
  const [currentPage, setCurrentPage] = useState(1)
  const { categories } = useSnapshot(VALTIO.CATEGOTY)

  const ITEMS_PER_PAGE = 8

  const visibleItems = categories.slice(0, currentPage * ITEMS_PER_PAGE)

  const handleLoadMore = () => {
    setCurrentPage(currentPage + 1)
  }

  return (
    <GridContainerDiv>
      {visibleItems.map((category, index) => (
        <Fragment key={index}>
          <CategoryGridItem
            name={category.categoryName}
            thumbnail={category.imageUrl}
            selectedCategory={selectedCategory}
            onClick={() => onCategoryChange(category.categoryName)}
          />
          {selectedCategory === category.categoryName && (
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
      {categories.length > currentPage * ITEMS_PER_PAGE && (
        <CategoryGridItem name={'더보기'} onClick={handleLoadMore} />
      )}
    </GridContainerDiv>
  )
}

export default MobileCategoryGrid

const GridContainerDiv = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 36px 12px;
  width: 100%;
`

const SubCategoryContainer = styled.div`
  grid-column: 1 / -1;
  grid-row: ${({ $index }) => Math.floor($index / 3) + 2};
`
