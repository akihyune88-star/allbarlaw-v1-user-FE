//* react core
import { useEffect, useState } from 'react'

//* external
import styled from 'styled-components'

//* internal
import { CATEGORY } from '../../../constants'
import { CategoryGridItem } from '../../atoms'

const WebCategoryGrid = ({ selectedCategory, onCategoryChange }) => {
  const [currentPage, setCurrentPage] = useState(1)
  const ITEMS_PER_PAGE = 13

  const visibleItems = CATEGORY.slice(0, currentPage * ITEMS_PER_PAGE)

  const handleLoadMore = () => {
    setCurrentPage(currentPage + 1)
  }

  return (
    <GridContainerDiv>
      {visibleItems.map((item, index) => (
        <CategoryGridItem
          key={index}
          name={item.category}
          selectedCategory={selectedCategory}
          onClick={onCategoryChange}
        />
      ))}
      {CATEGORY.length > currentPage * ITEMS_PER_PAGE && <CategoryGridItem name={'더보기'} onClick={handleLoadMore} />}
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
