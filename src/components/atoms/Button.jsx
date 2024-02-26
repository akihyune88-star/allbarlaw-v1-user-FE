//* react core

//* extrenal
import styled from 'styled-components'

//* internal
import { MAZE_FONT, MAZE_COLOR } from '../../constants'

const MazeButton = props => {
  const { onClick, selected, style, children } = props

  return (
    <ButtonWrapperDiv
      onClick={onClick}
      style={{
        ...style,
        ...MAZE_FONT.CAPTION_SM_12M,
        border: selected ? 'none' : `1px solid ${MAZE_COLOR.GREY100}`,
        backgroundColor: selected ? MAZE_COLOR.MAIN_GREEN : MAZE_COLOR.WHITE,
        color: selected ? MAZE_COLOR.WHITE : MAZE_COLOR.BLACK,
      }}
    >
      {children}
    </ButtonWrapperDiv>
  )
}

const ButtonWrapperDiv = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 7.5px 12px;
  border-radius: 60px;
  cursor: pointer;
`

export default MazeButton
