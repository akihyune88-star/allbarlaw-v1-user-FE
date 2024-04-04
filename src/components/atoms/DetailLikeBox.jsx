//* external
import { styled } from 'styled-components'
import { useSnapshot } from 'valtio'

//* internal
import { MAZE_COLOR, MAZE_FONT, MEDIA_QUERY } from '../../constants'
import { useMediaQuery } from '../../hooks'
import { WhiteHeartIcon } from '../../assets/icons'
import { setBlogLike } from '../../api'
import { VALTIO } from '../../constants/valtio'
import { setBlogLikeHandler } from '../../Helpers'
import { useEffect } from 'react'

const DetailLikeBox = () => {
  const { isLiked, likesCount, id } = useSnapshot(VALTIO.DETAIL_CASE)
  const { isMobile } = useMediaQuery()

  const toggleLike = async () => {
    const { isSuccess, isLiked } = await setBlogLike(id)

    if (isSuccess) {
      VALTIO.DETAIL_CASE.isLiked = isLiked
      VALTIO.DETAIL_CASE.likesCount = isLiked ? likesCount + 1 : likesCount - 1
      VALTIO.CASE_LIST.pickCases.map(pickCase => {
        if (pickCase.id === id) {
          pickCase.isLiked = isLiked
          pickCase.likesCount = isLiked ? pickCase.likesCount + 1 : pickCase.likesCount - 1
        }
        return pickCase
      })

      VALTIO.CASE_LIST.blogCases.map(blogCase => {
        if (blogCase.id === id) {
          blogCase.isLiked = isLiked
          blogCase.likesCount = isLiked ? blogCase.likesCount + 1 : blogCase.likesCount - 1
        }
        return blogCase
      })
    }
  }

  useEffect(() => {
    const result = { blogId: id, isLiked }

    // popup을 연 부모 window에 데이터 메시지 전송
    window.opener.postMessage({ result }, window.location.origin)
    console.log('window.opener', window.opener)
  }, [isLiked])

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
