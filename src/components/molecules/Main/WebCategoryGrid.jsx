//* react core
import { Fragment, useState } from 'react'

//* external
import styled from 'styled-components'

//* internal
// import { CATEGORY } from '../../../constants'
import { CategoryGridItem } from '../../atoms'
import { useSnapshot } from 'valtio'
import { VALTIO } from '../../../constants/valtio'
import SubCategory from './SubCategory'

const WebCategoryGrid = () => {
  const [selectedCategory, setSelectedCategory] = useState('')
  const [currentPage, setCurrentPage] = useState(1)
  const { categories } = useSnapshot(VALTIO.CATEGOTY)

  const ITEMS_PER_PAGE = 13

  const visibleCategories = categories.slice(0, currentPage * ITEMS_PER_PAGE)

  const handleLoadMore = () => {
    setCurrentPage(currentPage + 1)
  }
  const handleCategoryChange = category => {
    setSelectedCategory(pre => (pre === category ? '' : category))
  }
  return (
    <GridContainerDiv>
      {visibleCategories.map((item, index) => (
        <Fragment key={item.id}>
          <CategoryGridItem
            name={item.categoryName}
            imageUrl={item.imageUrl}
            clickedImageUrl={item.clickedImageUrl}
            selectedCategory={selectedCategory}
            onClick={handleCategoryChange}
          />
          {selectedCategory === item.categoryName && (
            <SubCategoryContainer $index={index}>
              <SubCategory selectedCategory={selectedCategory} />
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

export default WebCategoryGrid

const GridContainerDiv = styled.div`
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  grid-template-rows: repeat(2, auto);
  gap: 36px 12px;
`

const SubCategoryContainer = styled.div`
  grid-column: 1 / -1;
  grid-row: ${({ $index }) => Math.floor($index / 7) + 2};
`
