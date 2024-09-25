//* external
import { styled } from 'styled-components'
import _ from 'lodash'

//* internal
import { PageInfo } from '../components/atoms'
import { CaseListInfo } from '../assets/images'
import { AccordionMenu } from '../components/organisms'
import { useMediaQuery } from '../hooks'
import { SubCategoryDetail } from '../components/organisms/CaseList'
import { MEDIA_QUERY } from '../constants'

const CaseList = () => {
  const { isMobile } = useMediaQuery()

  return (
    <ContainerDiv>
      <PageInfo
        imageUrl={CaseListInfo}
        titleText='변호사의 글'
        descText={`변호사가 작성한 글을 읽고\n내 법률 문제의 해결방법을 찾으세요.`}
        style={{
          gridColumn: '1 / 3',
        }}
        type='blogList'
      />
      {!isMobile && <AccordionMenu />}
      <SubCategoryDetail />
    </ContainerDiv>
  )
}

const ContainerDiv = styled.div`
  display: grid;
  grid-template-rows: repeat(2, auto);
  margin-bottom: 70px;
  position: relative;

  ${MEDIA_QUERY.mobile} {
    display: flex;
    flex-direction: column;
    align-items: center;
  }
`

export default CaseList
