//* react core

//* external
import styled from 'styled-components'

//* internal
import { MAZE_FONT } from '../../../constants'

const InfoTextBox = ({ color, caseInfo, description, style }) => {
  return (
    <TextWrapperDiv style={style}>
      <div style={{ ...MAZE_FONT.HEADING_SM_20M, color: color }}>{caseInfo}</div>
      <div style={{ ...MAZE_FONT.TITLE_LG_36B, color: color, fontWeight: '700' }}>{description}</div>
    </TextWrapperDiv>
  )
}

export default InfoTextBox

const TextWrapperDiv = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 12px;
`
