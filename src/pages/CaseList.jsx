//* external
import { styled } from 'styled-components'
import _ from 'lodash'
import { useSnapshot } from 'valtio'

//* internal
import { PageInfo } from '../components/atoms'
import { CaseListInfo } from '../assets/images'
import { AccordionMenu, WebSearchBlogResultList } from '../components/organisms'
import { useMediaQuery } from '../hooks'
import { SubCategoryDetail } from '../components/organisms/CaseList'
import { MEDIA_QUERY } from '../constants'
import { VALTIO } from '../constants/valtio'

const CaseList = () => {
  const { isMobile } = useMediaQuery()

  const { isSearching } = useSnapshot(VALTIO.IS_SEARCHING)
  const { searchValue } = useSnapshot(VALTIO.SEARCH_VALUE)

  return (
    <>
      {!isSearching || !searchValue.length ? (
        <ContainerDiv>
          <PageInfo
            imageUrl={CaseListInfo}
            titleText='정제된 법률정보 사례 모음'
            descText={`올바로에서 엄선한 유사사례 입니다.\n나와 비슷한 사례를 찾아보고 해결방법을 확인하세요`}
            style={{
              gridColumn: '1 / 3',
            }}
          />
          {isMobile || <AccordionMenu />}
          <SubCategoryDetail />
        </ContainerDiv>
      ) : (
        <WebSearchBlogResultList />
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

export default CaseList
