//* react core

//* external
import styled from 'styled-components'

//* internal
import { HeartFillIcon, HeartIcon } from '../../assets/icons'
import { MAZE_COLOR, MAZE_FONT } from '../../constants'

const LikeBox = ({ isLiked, count }) => {
  return (
    <ContainerDiv>
      {isLiked ? <HeartFillIcon /> : <HeartIcon />}
      <div style={{ ...MAZE_FONT.CAPTION_SM_12M, color: MAZE_COLOR.MAIN_GREEN }}>{count}</div>
    </ContainerDiv>
  )
}

export default LikeBox

const ContainerDiv = styled.div`
  width: 42px;
  display: flex;
  align-items: center;
  gap: 8px;
`
