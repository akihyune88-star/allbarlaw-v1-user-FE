//* react core

//* external
import styled from 'styled-components'

//* internal
import { filterCategories } from '../../../Helpers'
import { HighlightSearchText } from '../../atoms'
import { MAZE_COLOR, MAZE_FONT } from '../../../constants'

const WebRecommendationList = ({ searchValue }) => {
  const filteredCategories = filterCategories(searchValue)

  return (
    <RecommendListDiv>
      {!!filteredCategories.length ? (
        filteredCategories.map((item, index) => (
          <div key={index}>
            {item.subCategories.map(subCategory => (
              <ItemDiv key={subCategory.id + subCategory.subcategoryName}>
                {HighlightSearchText(searchValue, subCategory.subcategoryName)}
              </ItemDiv>
            ))}
          </div>
        ))
      ) : (
        <div style={{ ...MAZE_FONT.CAPTION_LG_14M, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
          추천 검색어가 없습니다.
        </div>
      )}
    </RecommendListDiv>
  )
}

export default WebRecommendationList

const RecommendListDiv = styled.div`
  width: 100%;
  position: absolute;
  z-index: 2;
  margin-top: 5px;
  background-color: ${MAZE_COLOR.WHITE};
  border-radius: 8px;
  box-shadow:
    0px 0px 4px rgba(0, 0, 0, 0.1),
    0px 4px 6px rgba(0, 0, 0, 0.12);
  padding: 12px 0px;
`

const ItemDiv = styled.div`
  width: 100%;
  ${MAZE_FONT.CAPTION_LG_14M}
  padding: 12px 0px 12px 24px;
`
