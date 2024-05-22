import { css, styled } from 'styled-components'
import { MAZE_COLOR, MAZE_FONT, MEDIA_QUERY } from '../../constants'

const Sympathy = ({ likesCount, isLiked, style, clickLikeFn }) => {
  const clickLikeHandler = e => {
    e.stopPropagation()
    clickLikeFn()
  }
  return (
    <ContainerDiv style={style} onClick={clickLikeHandler}>
      <TextSpan $isLiked={isLiked}>공감</TextSpan>
      <CountText>{likesCount}</CountText>
    </ContainerDiv>
  )
}

const ContainerDiv = styled.div`
  display: flex;
  white-space: nowrap;
  cursor: pointer;
  border: 1px solid ${MAZE_COLOR.MAIN_GREEN};
  border-radius: 16px;
  box-sizing: content-box;
  height: 28px;
  width: fit-content;

  ${MEDIA_QUERY.mobile} {
    height: 20px;
  }
`

const TextSpan = styled.span`
  ${MAZE_FONT.BODY_SM_16B};
  position: relative;
  top: -1px;
  padding: 2px 8px;
  border-radius: 14px;
  height: 30px;

  ${({ $isLiked }) =>
    $isLiked
      ? css`
          border: 1px solid ${MAZE_COLOR.MAIN_GREEN};
          background-color: ${MAZE_COLOR.MAIN_GREEN};
          color: ${MAZE_COLOR.WHITE};
        `
      : css`
          background-color: rgba(8, 172, 4, 0.08);
          border: 1px solid ${MAZE_COLOR.MAIN_GREEN};
          border-left: 0;
          color: ${MAZE_COLOR.BLACK};
        `}
  border-left: 0;

  ${MEDIA_QUERY.mobile} {
    font-size: 12px;
    height: 22px;
  }
`

const CountText = styled.span`
  ${MAZE_FONT.BODY_SM_16M};
  padding: 3px 8px 2px 4px;
  color: ${MAZE_COLOR.MAIN_GREEN};

  ${MEDIA_QUERY.mobile} {
    font-size: 12px;
    height: 22px;
  }
`

export default Sympathy
