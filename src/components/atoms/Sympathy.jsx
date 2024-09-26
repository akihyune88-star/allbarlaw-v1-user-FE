import { styled } from 'styled-components'
import { MAZE_COLOR, MAZE_FONT, MEDIA_QUERY } from '../../constants'
import { Heart, HeartFill } from '../../assets/icons'
import { useMediaQuery } from '../../hooks'

const Sympathy = ({ likesCount, isLiked, style, clickLikeFn, type = 'list' }) => {
  const { isMobile } = useMediaQuery()

  const iconSize = isMobile ? '18' : '24'

  const clickLikeHandler = e => {
    e.stopPropagation()
    clickLikeFn()
  }

  return (
    <ContainerDiv style={style} onClick={clickLikeHandler} $type={type}>
      {isLiked ? <HeartFill width={iconSize} height={iconSize} /> : <Heart width={iconSize} height={iconSize} />}
      <CountText>공감 {likesCount}</CountText>
    </ContainerDiv>
  )
}

const ContainerDiv = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  white-space: nowrap;
  cursor: pointer;
  border-radius: 25px;
  box-sizing: content-box;
  background: #ffffffd9;
  border: ${({ $type }) => ($type === 'content' ? `1px solid ${MAZE_COLOR.MAIN_GREEN}` : 'none')};
  height: 30px;
  width: fit-content;
  gap: 2px;
  padding: 3px 12px;

  ${MEDIA_QUERY.mobile} {
    height: 22px;
  }
`

const CountText = styled.span`
  ${MAZE_FONT.BODY_SM_16M};
  color: ${MAZE_COLOR.MAIN_GREEN};
  display: flex;
  align-items: center;

  ${MEDIA_QUERY.mobile} {
    font-size: 12px;
  }
`

export default Sympathy
