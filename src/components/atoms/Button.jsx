//* react core

//* extrenal
import styled from 'styled-components'

//* internal
import { MAZE_FONT, MAZE_COLOR } from '../../constants'

const Button = props => {
  const { onClick, selected, style, children, isMobile } = props

  return (
    <ButtonWrapperDiv
      onClick={onClick}
      style={{
        ...style,
        ...(isMobile ? MAZE_FONT.BODY_SM_16M : MAZE_FONT.CAPTION_LG_14M),
        border: selected ? 'none' : `1px solid ${MAZE_COLOR.GREY100}`,
        backgroundColor: selected ? MAZE_COLOR.MAIN_GREEN : MAZE_COLOR.WHITE,
        color: selected ? MAZE_COLOR.WHITE : MAZE_COLOR.BLACK,
      }}
    >
      {children}
    </ButtonWrapperDiv>
  )
}

export default Button

const ButtonWrapperDiv = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 7.5px 12px;
  border-radius: 60px;
  cursor: pointer;
`
