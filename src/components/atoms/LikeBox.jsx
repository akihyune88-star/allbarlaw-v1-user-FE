//* react core

//* external
import styled from 'styled-components'

//* internal
import { HeartFillIconBig, HeartFillIconSmall, HeartIconBig, HeartIconSmall } from '../../assets/icons'
import { BREAK_POINT, MAZE_COLOR, MAZE_FONT } from '../../constants'

const LikeBox = ({ isLiked, count, isMobile = false }) => {
  return (
    <ContainerDiv>
      {isLiked ? (
        isMobile ? (
          <HeartFillIconSmall />
        ) : (
          <HeartFillIconBig />
        )
      ) : isMobile ? (
        <HeartIconSmall />
      ) : (
        <HeartIconBig />
      )}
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
  ${MAZE_FONT.BODY_LG_18B}
  margin-left: 8px;
  font-weight: 700;
  display: flex;
  align-items: center;
  padding: 3px 0px 0px 0px;

  @media (max-width: ${BREAK_POINT.MOBILE}px) {
    ${MAZE_FONT.CAPTION_SM_12M}
    font-weight: 500;
    margin-left: 4px;
    padding: 2px 0px 0px 0px;
  }
`
