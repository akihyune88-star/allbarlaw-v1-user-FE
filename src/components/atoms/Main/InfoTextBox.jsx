//* react core

//* external
import styled from 'styled-components'

//* internal
import { BREAK_POINT, MAZE_FONT } from '../../../constants'
import { useMediaQuery } from '../../../hooks'

const InfoTextBox = ({ color, caseInfo, description, style }) => {
  const { isMobile } = useMediaQuery()

  return (
    <TextWrapperDiv style={style}>
      <div style={{ ...(!isMobile ? MAZE_FONT.HEADING_SM_20M : MAZE_FONT.CAPTION_LG_14M), color: color }}>
        {caseInfo}
      </div>
      <div style={{ ...(!isMobile ? MAZE_FONT.TITLE_LG_36B : MAZE_FONT.BODY_LG_18B), color: color }}>{description}</div>
    </TextWrapperDiv>
  )
}

export default InfoTextBox

const TextWrapperDiv = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 8px;

  @media (max-width: ${BREAK_POINT.MOBILE}px) {
    gap: 4px;
  }
`
