//* external
import { styled } from 'styled-components'
import { useSnapshot } from 'valtio'

//* internal
import { useMediaQuery } from '../hooks'
import { AccordionMenu, WebSearchVideoResultList } from '../components/organisms'
import { PageInfo } from '../components/atoms'
import { CaseVideoInfo } from '../assets/images'
import { MEDIA_QUERY } from '../constants'
import { VALTIO } from '../constants/valtio'
import { VideoDetail } from '../components/organisms/CaseVideo'
import { useSearchParams } from 'react-router-dom'
import { SubCategoryDetail } from '../components/organisms/CaseList'
import { VALTIO } from '../constants/valtio'

const CaseVideo = () => {
  const { isSearching } = useSnapshot(VALTIO.IS_SEARCHING)
  const { searchValue } = useSnapshot(VALTIO.SEARCH_VALUE)
  const [searchParams, setSearchParams] = useSearchParams()
  const videoId = searchParams.toString()
  const { isMobile } = useMediaQuery()

  return (
    <>
      {!isSearching || !searchValue.length ? (
        <ContainerDiv>
          <PageInfo
            imageUrl={CaseVideoInfo}
            titleText='정제된 법률정보 사례 영상'
            descText={`법률정보, 유사한 사례영상으로 확인하고 올바른 정보 확인하세요.\n나와 비슷한 사례를 찾아보고 해결방법을 확인하세요`}
            style={{
              gridColumn: '1 / 3',
            }}
          />
          {isMobile || <AccordionMenu />}
          {videoId ? <VideoDetail /> : <SubCategoryDetail />}
        </ContainerDiv>
      ) : (
        <WebSearchVideoResultList />
      )}
    </>
  )
}

const ContainerDiv = styled.div`
  display: grid;
  grid-template-columns: 1fr 2fr;
  grid-template-rows: repeat(2, auto);
  margin-bottom: 80px;

  ${MEDIA_QUERY.mobile} {
    display: flex;
    flex-direction: column;
    align-items: center;
  }
`

export default CaseVideo
