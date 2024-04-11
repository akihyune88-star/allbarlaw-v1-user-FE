//* react core
import { useEffect } from 'react'

//* external
import _ from 'lodash'
import styled from 'styled-components'
import { useSnapshot } from 'valtio'

//* internal
import { GrayButton, Loading, MobileCaseNumberInfo } from '../../atoms'
import CardList from '../CardList'
import RecommendKeyword from './RecommendKeyword'
import RecommendCase from './RecommendCase'
import { VALTIO } from '../../../constants/valtio'
import { searchApi } from '../../../api'

const BlogSearchResult = () => {
  const { blogCaseCount, blogCases } = useSnapshot(VALTIO.SEARCH_RESULT)
  const { searchValue } = useSnapshot(VALTIO.SEARCH_VALUE)

  useEffect(() => {
    window.scrollTo(0, 0)
    searchApi(searchValue, 'blog')
  }, [searchValue])

  const clickOtherButtonHandler = () => {
    searchApi(searchValue, 'blog', true)
  }

  return (
    <>
      <MobileCaseNumberInfo caseName={'블로그 사례'} caseNumber={blogCaseCount} isBorder={!blogCaseCount} />
      {blogCaseCount > 0 && !_.isEmpty(blogCases) && (
        <>
          <CardList list={blogCases} type={'blog'} mustHighlight />
          {blogCases.length < blogCaseCount && (
            <GrayButton
              style={{ margin: '24px 0px' }}
              onClick={clickOtherButtonHandler}
            >{`블로그 더보기 (${blogCases.length}/${blogCaseCount})`}</GrayButton>
          )}
        </>
      )}
      {!blogCaseCount && _.isEmpty(blogCases) && (
        <RecommendWrapperDiv>
          <RecommendKeyword isBorder />
          <RecommendCase isBlogMobile />
        </RecommendWrapperDiv>
      )}
    </>
  )
}

export default BlogSearchResult

const RecommendWrapperDiv = styled.div`
  padding: 0px 24px;
`
