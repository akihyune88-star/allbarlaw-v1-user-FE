//* react core
import { useEffect } from 'react'

//* external
import _ from 'lodash'
import { useSnapshot } from 'valtio'

//* internal
import { GrayButton, MobileCaseNumberInfo } from '../../atoms'
import CardList from '../CardList'
import RecommendKeyword from './RecommendKeyword'
import { VALTIO } from '../../../constants/valtio'
import { styled } from 'styled-components'
import { MAZE_FONT, MEDIA_QUERY } from '../../../constants'
import { searchApi } from '../../../api'
import { useMediaQuery } from '../../../hooks'

const TotalSearchResult = ({ selectedTab, onChangeTab }) => {
  const { blogCaseCount = 0, blogCases, videoCaseCount = 0, videoCases } = useSnapshot(VALTIO.SEARCH_RESULT)
  const { searchValue } = useSnapshot(VALTIO.SEARCH_VALUE)
  const { isMobile } = useMediaQuery()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  useEffect(() => {
    if (!blogCaseCount || !videoCaseCount) {
      const LocalSearchValue = sessionStorage.getItem('searchValue')
      searchApi(searchValue || LocalSearchValue || '')
    }
  }, [selectedTab])

  return (
    <>
      <TotalCaseNumberP>{`총 ${
        blogCaseCount + videoCaseCount
      }개 검색결과 (블로그 ${blogCaseCount}건, 동영상 ${videoCaseCount}건)`}</TotalCaseNumberP>
      <MobileCaseNumberInfo caseName={'블로그 사례'} caseNumber={blogCaseCount} />
      {blogCaseCount > 0 && !_.isEmpty(blogCases) && (
        <OtherBlogCaseButtonDiv>
          <CardList list={blogCases} type={'blog'} mustHighlight valtio={VALTIO.SEARCH_RESULT} />
          <GrayButton
            style={{ margin: isMobile ? '24px 24px 0' : '24px 0 0' }}
            onClick={() => onChangeTab(1)}
          >{`블로그 사례 ${blogCaseCount}건 더보기`}</GrayButton>
        </OtherBlogCaseButtonDiv>
      )}
      <MobileCaseNumberInfo caseName={'동영상 사례'} caseNumber={videoCaseCount} />
      {videoCaseCount > 0 && !_.isEmpty(videoCases) && (
        <>
          <CardList list={videoCases} type={'video'} mustHighlight valtio={VALTIO.SEARCH_RESULT} />
          <GrayButton
            style={{ margin: isMobile ? '24px 24px 0' : '24px 0px' }}
            onClick={() => onChangeTab(2)}
          >{`동영상 사례 ${videoCaseCount}건 더보기`}</GrayButton>
        </>
      )}
      {!blogCaseCount && !videoCaseCount && <RecommendKeyword />}
    </>
  )
}

const TotalCaseNumberP = styled.p`
  ${MAZE_FONT.BODY_SM_16B}
  padding: 16px 0;

  ${MEDIA_QUERY.mobile} {
    padding: 16px 24px;
  }
`

const OtherBlogCaseButtonDiv = styled.div`
  margin-bottom: 40px;
`

export default TotalSearchResult
