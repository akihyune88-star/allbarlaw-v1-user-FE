//* react core

//* external
import styled from 'styled-components'

//* internal
import { HeartFillIconBig, HeartFillIconSmall, HeartIconBig, HeartIconSmall } from '../../assets/icons'
import { BREAK_POINT, MAZE_COLOR, MAZE_FONT } from '../../constants'
import { useMediaQuery } from '../../hooks'

const LikeBox = ({ isLiked, count }) => {
  return (
    <ContainerDiv>
      {isLiked ? <HeartFillIconSmall /> : <HeartIconSmall />}
      <TextDiv style={{ color: MAZE_COLOR.MAIN_GREEN }}>{count}</TextDiv>
    </ContainerDiv>
  )
}

export default LikeBox

const ContainerDiv = styled.div`
  display: flex;
  align-items: center;
`

const TextDiv = styled.div`
  ${MAZE_FONT.CAPTION_SM_12M}
  margin-left: 8px;
  display: flex;
  align-items: center;
`
