import { styled } from 'styled-components'
import { MAZE_COLOR, MAZE_FONT, MEDIA_QUERY } from '../../../constants'
import { Heart, HeartFill } from '../../../assets/icons'
import { useMediaQuery } from '../../../hooks'

const BlogSympathy = ({ likesCount, isLiked, style, clickLikeFn }) => {
  const { isMobile } = useMediaQuery()

  const iconSize = isMobile ? '18' : '24'

  const clickLikeHandler = e => {
    e.stopPropagation()
    clickLikeFn()
  }
  return (
    <ContainerDiv style={style} onClick={clickLikeHandler}>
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
  border: 1px solid ${MAZE_COLOR.MAIN_GREEN};
  border-radius: 25px;
  box-sizing: content-box;
  height: 40px;
  width: fit-content;
  gap: 2px;
  padding: 0 12px;

  ${MEDIA_QUERY.mobile} {
    height: 34px;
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

export default BlogSympathy
