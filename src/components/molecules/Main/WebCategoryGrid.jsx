//* react core
import { useState } from 'react'

//* external
import styled from 'styled-components'

//* internal
// import { CATEGORY } from '../../../constants'
import { CategoryGridItem } from '../../atoms'
import { useSnapshot } from 'valtio'
import { VALTIO } from '../../../constants/valtio'

const WebCategoryGrid = ({ selectedCategory, onCategoryChange }) => {
  const [currentPage, setCurrentPage] = useState(1)
  const { categories } = useSnapshot(VALTIO.CATEGOTY)

  const ITEMS_PER_PAGE = 13

  const visibleCategories = categories.slice(0, currentPage * ITEMS_PER_PAGE)

  const handleLoadMore = () => {
    setCurrentPage(currentPage + 1)
  }

  return (
    <GridContainerDiv>
      {visibleCategories.map((item, index) => (
        <CategoryGridItem
          key={index}
          name={item.categoryName}
          thumbnail={item.imageUrl}
          selectedCategory={selectedCategory}
          onClick={onCategoryChange}
        />
      ))}
      {categories.length > currentPage * ITEMS_PER_PAGE && (
        <CategoryGridItem name={'더보기'} onClick={handleLoadMore} />
      )}
    </GridContainerDiv>
  )
}

export default WebCategoryGrid

const GridContainerDiv = styled.div`
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  grid-template-rows: repeat(2, auto);
  gap: 36px 12px;
`
