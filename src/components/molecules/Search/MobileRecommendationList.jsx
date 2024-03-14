//* react core

//* external
import _ from 'lodash'
import styled from 'styled-components'
import { useSnapshot } from 'valtio'

//* internal
import { MAZE_FONT } from '../../../constants'

import { HighlightSearchText } from '../../atoms'
import { VALTIO } from '../../../constants/valtio'
import { filterKeywords } from '../../../Helpers'

const MobileRecommendationList = ({ onChange }) => {
  const { searchValue } = useSnapshot(VALTIO.SEARCH_VALUE)

  const filterdKeywords = filterKeywords(searchValue)

  const handleClick = keyword => {
    onChange(keyword)
    VALTIO.INPUT_FOCUS.isInputFocused = false
  }

  console.log('filterdKeywords', filterdKeywords)

  return (
    <ContainerDiv>
      {!_.isEmpty(searchValue.trim()) &&
        filterdKeywords.map((item, index) => (
          <ItemDiv key={index} onClick={() => handleClick(item)}>
            {HighlightSearchText(searchValue, item)}
          </ItemDiv>
        ))}
    </ContainerDiv>
  )
}

export default MobileRecommendationList

const ContainerDiv = styled.div`
  width: 100%;
  height: 100vh;
  overflow-y: scroll;
`

const ItemDiv = styled.div`
  width: 100%;
  ${MAZE_FONT.CAPTION_LG_14M}
  padding: 12px 0px 12px 24px;
  cursor: pointer;
`
