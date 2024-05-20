//* react core
import { Fragment, useEffect, useState } from 'react'

//* external
import styled from 'styled-components'
import { useSnapshot } from 'valtio'
import _ from 'lodash'

//* internal
import { CategoryGridItem } from '../../atoms'
import { SubCategory } from '../../molecules'
import { VALTIO } from '../../../constants/valtio'

const MobileCategoryGrid = () => {
  const [selectedCategory, setSelectedCategory] = useState('')
  const [isMorePage, setIsMorePage] = useState(null)
  const [isSubCategoryOpen, setIsSubCategoryOpen] = useState(false)
  const { categories } = useSnapshot(VALTIO.CATEGOTY)

  const ITEMS_PER_PAGE = 8

  const visibleItems = isMorePage ? categories : categories.slice(0, ITEMS_PER_PAGE)

  const handleClick = categoryName => {
    setSelectedCategory(categoryName)
    setIsSubCategoryOpen(true)
  }

  const handleLoadMore = () => {
    setIsMorePage(pre => !pre)
  }

  useEffect(() => {
    if (categories.length > ITEMS_PER_PAGE) setIsMorePage(false)
  }, [])
  return (
    <GridContainerDiv>
      {visibleItems.map((category, index) => (
        <Fragment key={index}>
          <CategoryGridItem
            name={category.categoryName}
            imageUrl={category.imageUrl}
            clickedImageUrl={category.clickedImageUrl}
            selectedCategory={selectedCategory}
            onClick={() => handleClick(category.categoryName)}
          />
          {isSubCategoryOpen && selectedCategory === category.categoryName && (
            <SubCategoryContainer $index={index}>
              <SubCategory selectedCategory={selectedCategory} />
            </SubCategoryContainer>
          )}
        </Fragment>
      ))}
      {!_.isNull(isMorePage) && isMorePage ? (
        <CategoryGridItem name={'닫기'} onClick={handleLoadMore} />
      ) : (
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
