//* external
import { styled } from 'styled-components'
import { useSnapshot } from 'valtio'

//* internal
import { useMediaQuery } from '../hooks'
import { AccordionMenu } from '../components/organisms'
import { PageInfo } from '../components/atoms'
import { CaseVideoInfo } from '../assets/images'
import { MEDIA_QUERY } from '../constants'
import { VideoDetail } from '../components/organisms/CaseVideo'
import { useParams } from 'react-router-dom'
import { SubCategoryDetail } from '../components/organisms/CaseList'

const CaseVideo = () => {
  const { isMobile } = useMediaQuery()
  const { id: videoId } = useParams()

  return (
    <ContainerDiv>
      <PageInfo
        imageUrl={CaseVideoInfo}
        titleText='변호사의 영상'
        descText={`변호사의 영상을 보고\n내 법률 문제의 해결방법을 찾으세요.`}
        style={{
          gridColumn: '1 / 3',
        }}
        type='videoList'
      />
      {isMobile || <AccordionMenu />}
      {videoId ? <VideoDetail /> : <SubCategoryDetail />}
    </ContainerDiv>
  )
}

const ContainerDiv = styled.div`
  display: grid;
  /* grid-template-columns: 1fr 2fr; */
  grid-template-rows: repeat(2, auto);
  margin-bottom: 70px;

  ${MEDIA_QUERY.mobile} {
    display: flex;
    flex-direction: column;
    align-items: center;
    margin-bottom: 0px;
  }
`

export default CaseVideo
