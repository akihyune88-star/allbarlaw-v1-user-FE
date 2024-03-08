//* react core

//* external
import styled from 'styled-components'
import { MAZE_COLOR, MAZE_FONT } from '../../../constants'
import { filterCategories } from '../../../Helpers'

//* internal

const MobileSearchList = ({ searchValue }) => {
  const filteredCategories = filterCategories(searchValue)

  console.log('filteredCategories', filteredCategories.length)

  if (filteredCategories.length === 0)
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', marginTop: '5%' }}>
        검색 결과가 없습니다.
      </div>
    )

  // 검색어와 서브 카테고리를 비교하여 일치하는 부분을 강조
  const highlightSearchText = (searchValue, subCategory) => {
    const parts = subCategory.split(new RegExp(`(${searchValue})`, 'gi'))
    return (
      <span>
        {parts.map((part, index) => (
          <span
            key={index}
            style={{
              ...MAZE_FONT.CAPTION_LG_14M,
              fontWeight: part.toLowerCase() === searchValue.toLowerCase() && '700',
              color: part.toLowerCase() === searchValue.toLowerCase() && MAZE_COLOR.MAIN_GREEN,
            }}
          >
            {part}
          </span>
        ))}
      </span>
    )
  }

  return (
    <ContainerDiv>
      {filteredCategories.map((item, index) => (
        <div key={index}>
          {item.subCategories.map(subCategory => (
            <ItemDiv key={subCategory.id + subCategory.subcategoryName}>
              {highlightSearchText(searchValue, subCategory.subcategoryName)}
            </ItemDiv>
          ))}
        </div>
      ))}
    </ContainerDiv>
  )
}

export default MobileSearchList

const ContainerDiv = styled.div`
  width: 100%;
  height: 100vh;
  overflow-y: scroll;
`

const ItemDiv = styled.div`
  width: 100%;
  ${MAZE_FONT.CAPTION_LG_14M}
  padding: 12px 0px 12px 24px;
`
