//* react core

//* extrenal
import styled from 'styled-components'

//* internal
import { MAZE_FONT, MAZE_COLOR } from '../../constants'

const GrayButton = props => {
  const { onClick, style, children } = props

  return (
    <ButtonWrapperDiv
      onClick={onClick}
      style={{
        ...style,
        ...MAZE_FONT.CAPTION_SM_12M,
        backgroundColor: MAZE_COLOR.GREY50,
        color: MAZE_COLOR.GREY500,
      }}
    >
      {children}
    </ButtonWrapperDiv>
  )
}

export default GrayButton

const ButtonWrapperDiv = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 8px 20px;
  border-radius: 60px;
  cursor: pointer;
`
