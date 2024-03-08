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
      <div style={{ ...(!isMobile ? MAZE_FONT.HEADING_SM_20M : MAZE_FONT.CAPTION_SM_12M), color: color }}>
        {caseInfo}
      </div>
      <div style={{ ...(!isMobile ? MAZE_FONT.TITLE_LG_36B : MAZE_FONT.BODY_SM_16B), color: color, fontWeight: '700' }}>
        {description}
      </div>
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
