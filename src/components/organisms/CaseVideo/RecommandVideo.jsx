//* external
import { useSnapshot } from 'valtio'
import { styled } from 'styled-components'
import _ from 'lodash'

//* internal
import { MAZE_COLOR, MAZE_FONT, MEDIA_QUERY } from '../../../constants'
import { VALTIO } from '../../../constants/valtio'
import { VideoCard } from '../../molecules'
import { useMediaQuery } from '../../../hooks'
import { setVideoLikeHandler } from '../../../Helpers'

const RecommandVideo = () => {
  const { RecommendedVideoCase } = useSnapshot(VALTIO.DETAIL_VIDEO)
  const { isMobile } = useMediaQuery()

  return (
    <>
      {!_.isEmpty(RecommendedVideoCase) && (
        <ContainerDiv>
          <TitleP>추천 영상</TitleP>
          <VideoCardWrapDiv>
            {RecommendedVideoCase.map((item, idx) => {
              return (
                <div key={item.id}>
                  <VideoCard
                    categoryName={item.categoryName}
                    subcategoryName={item.subcategoryName}
                    thumbnail={item.thumbnail}
                    likesCount={item.likesCount}
                    isLiked={item.isLiked}
                    title={item.title}
                    id={item.id}
                    clickLikeFn={() => setVideoLikeHandler(item.id, VALTIO.DETAIL_VIDEO)}
                  />
                  {isMobile && idx !== RecommendedVideoCase.length - 1 && <SparatorDiv />}
                </div>
              )
            })}
          </VideoCardWrapDiv>
        </ContainerDiv>
      )}
    </>
  )
}

const ContainerDiv = styled.div`
  ${MEDIA_QUERY.mobile} {
    margin: 20px 20px 0;
  }
`

const VideoCardWrapDiv = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
  padding: 24px 0;
  /* justify-content: space-between; */

  ${MEDIA_QUERY.mobile} {
    display: flex;
    flex-direction: column;
  }
`
const TitleP = styled.p`
  ${MAZE_FONT.BODY_SM_16B};
  padding: 20px 0;
  border-bottom: 1px solid ${MAZE_COLOR.GREY100};
`
const SparatorDiv = styled.div`
  width: 100%;
  height: 1px;
  background-color: ${MAZE_COLOR.GREY100};
  margin: 0 auto;
`
export default RecommandVideo
