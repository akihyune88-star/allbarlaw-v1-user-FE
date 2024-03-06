//* react core

//* external
import styled from 'styled-components'

//* internal
import { HeartFillIconBig, HeartFillIconSmall, HeartIconBig, HeartIconSmall } from '../../assets/icons'
import { BREAK_POINT, MAZE_COLOR, MAZE_FONT } from '../../constants'

const LikeBox = ({ isLiked, count, isMobile = false }) => {
  return (
    <div style={{ display: 'flex' }}>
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
    </div>
  )
}

export default LikeBox

const TextDiv = styled.div`
  ${MAZE_FONT.BODY_LG_18B}
  margin-left: 8px;
  font-weight: 700;
  display: flex;
  justify-content: center;
  align-items: center;

  @media (max-width: ${BREAK_POINT.MOBILE}px) {
    ${MAZE_FONT.CAPTION_SM_12M}
    font-weight: 500;
  }
`
