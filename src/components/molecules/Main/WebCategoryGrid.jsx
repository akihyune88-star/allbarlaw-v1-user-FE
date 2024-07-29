//* react core
import { Fragment, useEffect, useState } from 'react'

//* external
import _ from 'lodash'
import styled from 'styled-components'

//* internal
import { CategoryGridItem } from '../../atoms'
import { useSnapshot } from 'valtio'
import { VALTIO } from '../../../constants/valtio'
import SubCategory from './SubCategory'

const WebCategoryGrid = () => {
  const [selectedCategory, setSelectedCategory] = useState('')
  const [isMorePage, setIsMorePage] = useState(null)
  const { categories } = useSnapshot(VALTIO.CATEGOTY)

  const ITEMS_PER_PAGE = 11

  const handleLoadMore = () => {
    setIsMorePage(pre => !pre)
  }
  const handleCategoryChange = category => {
    setSelectedCategory(pre => (pre === category ? '' : category))
  }

  useEffect(() => {
    if (categories.length > ITEMS_PER_PAGE) setIsMorePage(false)
  }, [])
  return (
    <GridContainerDiv>
      {(isMorePage ? categories : categories.slice(0, 11)).map((item, index) => (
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

      {!_.isNull(isMorePage) && isMorePage ? (
        <CategoryGridItem name={'닫기'} onClick={handleLoadMore} />
      ) : (
        <CategoryGridItem name={'더보기'} onClick={handleLoadMore} />
      )}
    </GridContainerDiv>
  )
}

export default WebCategoryGrid

const GridContainerDiv = styled.div`
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  grid-template-rows: repeat(2, auto);
  gap: 36px 12px;
`

const SubCategoryContainer = styled.div`
  grid-column: 1 / -1;
  grid-row: ${({ $index }) => Math.floor($index / 6) + 2};
`
