//* react core

//* extrenal
import styled from 'styled-components'

//* internal
import { MAZE_FONT, MAZE_COLOR, MEDIA_QUERY } from '../../constants'
import { useMediaQuery } from '../../hooks'

const Button = props => {
  const { onClick, selected, style, children, border = '' } = props

  const { isMobile } = useMediaQuery()

  return (
    <ButtonWrapperDiv
      onClick={onClick}
      style={{
        ...(isMobile ? MAZE_FONT.CAPTION_LG_14M : MAZE_FONT.BODY_SM_16M),
        border: border ? border : selected ? 'none' : `1px solid ${MAZE_COLOR.GREY100}`,
        backgroundColor: selected ? MAZE_COLOR.MAIN_GREEN : MAZE_COLOR.WHITE,
        color: selected ? MAZE_COLOR.WHITE : MAZE_COLOR.BLACK,
        ...style,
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
  padding: 8px 20px;
  border-radius: 60px;
  cursor: pointer;

  ${MEDIA_QUERY.mobile} {
    padding: 4px 12px;
  }
`
