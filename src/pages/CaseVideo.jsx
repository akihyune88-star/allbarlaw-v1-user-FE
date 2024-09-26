//* external
import { styled } from 'styled-components'
import { useLocation, useParams } from 'react-router-dom'
import { useSnapshot } from 'valtio'

//* internal
import { useMediaQuery } from '../hooks'
import { AccordionMenu } from '../components/organisms'
import { PageInfo } from '../components/atoms'
import { CaseVideoInfo } from '../assets/images'
import { MEDIA_QUERY } from '../constants'
import { VideoDetail } from '../components/organisms/CaseVideo'
import { SubCategoryDetail } from '../components/organisms/CaseList'
import { AICaseTag } from '../components/molecules'
import { VALTIO } from '../constants/valtio'
import { isEmpty } from 'lodash'

const CaseVideo = () => {
  const { isMobile } = useMediaQuery()
  const { id: videoId } = useParams()
  const { aiCases } = useSnapshot(VALTIO.DETAIL_VIDEO)

  return (
    <>
      <ContainerDiv>
        <PageInfo
          imageUrl={CaseVideoInfo}
          titleText='변호사의 영상'
          descText={`변호사의 영상을 보고\n내 법률 문제의 해결방법을 찾으세요.`}
          style={{
            gridColumn: '1 / 3',
          }}
        />
        {isMobile || <AccordionMenu />}
        {videoId ? <VideoDetail /> : <SubCategoryDetail />}
      </ContainerDiv>
      {videoId && !isEmpty(aiCases) && <AICaseTag type='content' />}
    </>
  )
}

const ContainerDiv = styled.div`
  display: grid;
  /* grid-template-columns: 1fr 2fr; */
  grid-template-rows: repeat(3, auto);
  margin-bottom: 70px;

  ${MEDIA_QUERY.mobile} {
    display: flex;
    flex-direction: column;
    align-items: center;
    margin-bottom: 0px;
  }
`

export default CaseVideo
