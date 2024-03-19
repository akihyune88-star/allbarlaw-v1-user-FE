//* react core

//* external
import _ from 'lodash'
import styled from 'styled-components'

//* internal
import { GrayButton, MobileCaseNumberInfo } from '../../atoms'
import CardList from '../CardList'
import RecommendKeyword from './RecommendKeyword'
import RecommendCase from './RecommendCase'

const MobileBlogResult = ({ blogList = [], blogCaseNumber }) => {
  return (
    <>
      <MobileCaseNumberInfo caseName={'블로그 사례'} caseNumber={blogCaseNumber} isBorder={blogCaseNumber === 0} />
      {blogCaseNumber > 0 && !_.isEmpty(blogList) ? (
        <div style={{ padding: '0px 24px' }}>
          <CardList list={blogList} type={'blog'} mustHighlight />
          <GrayButton style={{ margin: '24px 0px' }} onClick={() => onChangeTab(1)}>{`블로그 사례 ${
            blogCaseNumber - 3
          }건 더보기`}</GrayButton>
        </div>
      ) : (
        <RecommendWrapperDiv>
          <RecommendKeyword isBorder />
          <RecommendCase isBlogMobile />
        </RecommendWrapperDiv>
      )}
    </>
  )
}

export default MobileBlogResult

const RecommendWrapperDiv = styled.div`
  padding: 0px 24px;
`
