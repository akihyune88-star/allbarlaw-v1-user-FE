//* external
import { useSnapshot } from 'valtio'
import { styled } from 'styled-components'
import _ from 'lodash'

//* internal
import { MAZE_FONT, MEDIA_QUERY } from '../../../constants'
import { VALTIO } from '../../../constants/valtio'
import { VideoCard } from '../../molecules'
import { setVideoLike } from '../../../api'

const RecommandVideo = () => {
  const { RecommendedVideoCase } = useSnapshot(VALTIO.DETAIL_VIDEO)

  const setVideoLikeHandler = async id => {
    const { isSuccess, isLiked } = await setVideoLike(id)
    if (isSuccess) {
      VALTIO.DETAIL_VIDEO.RecommendedVideoCase.map(caseVideo => {
        if (caseVideo.id === id) {
          caseVideo.isLiked = isLiked
          caseVideo.likesCount = isLiked ? caseVideo.likesCount + 1 : caseVideo.likesCount - 1
        }
        return caseVideo
      })
    }
  }

  return (
    <ContainerDiv>
      {!_.isEmpty(RecommendedVideoCase) && (
        <>
          <p style={MAZE_FONT.CAPTION_LG_14B}>추천 영상</p>
          <VideoCardWrapDiv>
            {RecommendedVideoCase.map(item => {
              return (
                <VideoCard
                  key={item.id}
                  categoryName={item.categoryName}
                  subcategoryName={item.subcategoryName}
                  thumbnail={item.thumbnail}
                  isLiked={item.isLiked}
                  likesCount={item.likesCount}
                  title={item.title}
                  id={item.id}
                  likeSubmitHandler={setVideoLikeHandler}
                />
              )
            })}
          </VideoCardWrapDiv>
        </>
      )}
    </ContainerDiv>
  )
}

const ContainerDiv = styled.div`
  padding-top: 32px;

  ${MEDIA_QUERY.mobile} {
    padding: 24px;
  }
`

const VideoCardWrapDiv = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
  padding-top: 16px;

  ${MEDIA_QUERY.mobile} {
    display: flex;
    flex-direction: column;
  }
`

export default RecommandVideo
