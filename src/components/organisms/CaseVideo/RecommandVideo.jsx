//* external
import { useSnapshot } from 'valtio'
import { styled } from 'styled-components'
import _ from 'lodash'

//* internal
import { MAZE_FONT, MEDIA_QUERY } from '../../../constants'
import { VALTIO } from '../../../constants/valtio'
import { VideoCard } from '../../molecules'

const RecommandVideo = () => {
  const { RecommendedVideoCase } = useSnapshot(VALTIO.DETAIL_VIDEO)

  return (
    <ContainerDiv>
      {!_.isEmpty(RecommendedVideoCase) && (
        <>
          <p style={MAZE_FONT.CAPTION_LG_14B}>추천 영상</p>
          <VideoCardWrapDiv>
            {RecommendedVideoCase.map(item => (
              <VideoCard
                key={item.id}
                categoryName={item.categoryName}
                subcategoryName={item.subcategoryName}
                thumbnail={item.thumbnail}
                isLiked={item.isLiked}
                likesCount={item.likesCount}
                title={item.title}
                id={item.id}
              />
            ))}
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
