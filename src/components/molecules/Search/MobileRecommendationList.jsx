//* react core
import { useEffect, useState } from 'react'

//* external
import _ from 'lodash'
import styled from 'styled-components'

//* internal
import { MAZE_FONT } from '../../../constants'
import { HighlightSearchText } from '../../atoms'
import { VALTIO } from '../../../constants/valtio'
import { filterKeywords } from '../../../Helpers'

const MobileRecommendationList = ({ inputValue, onChange }) => {
  const [filterdKeywords, setFilterdKeywords] = useState([])

  const handleClick = keyword => {
    onChange(keyword)
    VALTIO.INPUT_FOCUS.isInputFocused = false
  }

  useEffect(() => {
    if (inputValue.trim() === '') {
      setFilterdKeywords([])
    } else {
      setFilterdKeywords(filterKeywords(inputValue))
    }
  }, [inputValue])

  return (
    <ContainerDiv>
      {inputValue.length > 0 &&
        filterdKeywords.map((item, index) => (
          <ItemDiv key={index} onClick={() => handleClick(item)}>
            {HighlightSearchText(inputValue, item, MAZE_FONT.CAPTION_LG_14M)}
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
