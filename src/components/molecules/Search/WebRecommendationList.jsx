//* react core

//* external
import _ from 'lodash'
import styled from 'styled-components'
import { useLocation, useNavigate } from 'react-router-dom'

//* internal
import { filterKeywords } from '../../../Helpers'
import { HighlightSearchText } from '../../atoms'
import { MAZE_COLOR, MAZE_FONT, ROUTES } from '../../../constants'
import { VALTIO } from '../../../constants/valtio'

const WebRecommendationList = ({ searchValue, setInputValue, setRecommendationsVisible }) => {
  const filterdKeywords = filterKeywords(searchValue)

  const location = useLocation()
  const navigate = useNavigate()

  const handleClick = keyword => {
    setInputValue(keyword)
    VALTIO.IS_SEARCHING.isSearching = true
    setRecommendationsVisible(false)

    if (location.pathname === ROUTES.MAIN || location.pathname === ROUTES.INTRO) {
      navigate(ROUTES.CASE_LIST)
    }
  }

  return (
    <RecommendListDiv>
      {!_.isEmpty(searchValue.trim()) && !_.isEmpty(filterdKeywords) ? (
        filterdKeywords.map((item, index) => (
          <ItemDiv key={index} onClick={() => handleClick(item)}>
            {HighlightSearchText(searchValue, item, MAZE_FONT.CAPTION_LG_14M)}
          </ItemDiv>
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
  box-shadow: 0px 0px 4px rgba(0, 0, 0, 0.1), 0px 4px 6px rgba(0, 0, 0, 0.12);
  padding: 12px 0px;
`

const ItemDiv = styled.div`
  width: 100%;
  ${MAZE_FONT.CAPTION_LG_14M}
  padding: 12px 0px 12px 24px;
  cursor: pointer;
  transition: background-color 0.3s ease;

  &:hover {
    background-color: rgba(8, 172, 4, 0.05);
  }
`
