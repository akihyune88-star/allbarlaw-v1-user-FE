//* external
import { styled } from 'styled-components'
import { useSnapshot } from 'valtio'

//* internal
import { MAZE_COLOR, MAZE_FONT, MEDIA_QUERY } from '../../constants'
import { useMediaQuery } from '../../hooks'
import { WhiteHeartIcon } from '../../assets/icons'
import { setBlogLike } from '../../api'
import { VALTIO } from '../../constants/valtio'

const DetailLikeBox = () => {
  const { isLiked, likesCount, id } = useSnapshot(VALTIO.DETAIL_CASE)
  const { isMobile } = useMediaQuery()

  const toggleLike = async () => {
    const { isSuccess, data } = await setBlogLike(id)

    if (isSuccess) {
      VALTIO.DETAIL_CASE.isLiked = data.isLiked
      VALTIO.DETAIL_CASE.likesCount = data.isLiked ? likesCount + 1 : likesCount - 1
    }
  }

  return (
    <LikeWrapButton onClick={toggleLike}>
      <WhiteHeartIcon fill={isLiked ? MAZE_COLOR.WHITE : 'none'} style={{ width: isMobile ? 16 : 24 }} />
      {likesCount}
    </LikeWrapButton>
  )
}

const LikeWrapButton = styled.button`
  ${MAZE_FONT.HEADING_SM_20B}
  color: ${MAZE_COLOR.WHITE};
  display: flex;
  align-items: center;
  gap: 8px;

  ${MEDIA_QUERY.mobile} {
    font-size: 14px;
  }
`
export default DetailLikeBox
