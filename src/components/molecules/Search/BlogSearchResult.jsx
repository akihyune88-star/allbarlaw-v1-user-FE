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
import { useMediaQuery } from '../../../hooks'

const BlogSearchResult = () => {
  const { blogCaseCount, blogCases } = useSnapshot(VALTIO.SEARCH_RESULT)
  const { searchValue } = useSnapshot(VALTIO.SEARCH_VALUE)
  const { isMobile } = useMediaQuery()

  useEffect(() => {
    window.scrollTo(0, 0)
    searchApi(searchValue, 'blog')
  }, [searchValue])

  const clickOtherButtonHandler = () => {
    searchApi(searchValue, 'blog', true)
  }

  return (
    <>
      <MobileCaseNumberInfo caseName={'블로그 사례'} caseNumber={blogCaseCount ?? 0} isBorder={!blogCaseCount} />
      {blogCaseCount > 0 && !_.isEmpty(blogCases) && (
        <>
          <CardList list={blogCases} type={'blog'} mustHighlight valtio={VALTIO.SEARCH_RESULT} />
          {blogCases.length < blogCaseCount && (
            <GrayButton
              style={{ margin: isMobile ? 24 : '24px 0px' }}
              onClick={clickOtherButtonHandler}
            >{`블로그 더보기 (${blogCases.length}/${blogCaseCount})`}</GrayButton>
          )}
        </>
      )}
      {!blogCaseCount && _.isEmpty(blogCases) && (
        <>
          <RecommendKeyword isBorder />
          {/* <RecommendCase isBlogMobile /> */}
        </>
      )}
    </>
  )
}

export default BlogSearchResult
