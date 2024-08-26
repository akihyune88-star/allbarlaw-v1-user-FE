import { styled } from 'styled-components'
import { MAZE_COLOR, MAZE_FONT, MEDIA_QUERY } from '../../constants'
import { Heart, HeartFill } from '../../assets/icons'
import { useMediaQuery } from '../../hooks'

//* type: small(메인페이지, 블로그/영상 리스트 페이지), large(상세 페이지)
const Sympathy = ({ likesCount, isLiked, style, clickLikeFn, type = 'small' }) => {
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
  border: 1px solid ${MAZE_COLOR.MAIN_GREEN};
  border-radius: 25px;
  box-sizing: content-box;
  height: ${({ $type }) => ($type === 'small' ? '30px' : '40px')};
  width: fit-content;
  gap: 2px;
  padding: 0 12px;

  ${MEDIA_QUERY.mobile} {
    height: ${({ $type }) => ($type === 'small' ? '22px' : '34px')};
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
