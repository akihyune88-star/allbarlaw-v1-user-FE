import React from 'react'
import { styled } from 'styled-components'
import { HeartIconSmall } from '../../../assets/icons'
import { MAZE_COLOR, MAZE_FONT, MEDIA_QUERY } from '../../../constants'
import { useSnapshot } from 'valtio'
import { VALTIO } from '../../../constants/valtio'
import { setVideoLike } from '../../../api'

const VideoLikeBox = () => {
  const { isLiked, likesCount, id } = useSnapshot(VALTIO.DETAIL_VIDEO)

  const toggleLike = async () => {
    const { isSuccess, data } = await setVideoLike(id)

    if (isSuccess) {
      VALTIO.DETAIL_VIDEO.isLiked = data.isLiked
      VALTIO.DETAIL_VIDEO.likesCount = data.isLiked ? likesCount + 1 : likesCount - 1
    }
  }
  return (
    <LikeButton onClick={toggleLike}>
      <HeartIconSmall fill={isLiked ? MAZE_COLOR.MAIN_GREEN : 'none'} />
      {likesCount}
    </LikeButton>
  )
}

const LikeButton = styled.button`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 16px;
  border-radius: 100px;
  ${MAZE_FONT.CAPTION_LG_14B};
  color: ${MAZE_COLOR.MAIN_GREEN};
  background-color: rgba(8, 172, 4, 0.05);
  cursor: pointer;

  ${MEDIA_QUERY.mobile} {
    font-size: 12px;
  }
`

export default VideoLikeBox
