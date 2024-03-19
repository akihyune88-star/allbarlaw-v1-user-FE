//* react core

//* external
import _ from 'lodash'

//* internal
import { GrayButton, MobileCaseNumberInfo } from '../../atoms'
import CardList from '../CardList'
import RecommendKeyword from './RecommendKeyword'

const MobileTotalResult = ({ blogList = [], blogCaseNumber, videoList = [], videoCaseNumber, onChangeTab }) => {
  return (
    <>
      <MobileCaseNumberInfo caseName={'블로그 사례'} caseNumber={blogCaseNumber} isBorder={blogCaseNumber === 0} />
      {blogCaseNumber > 0 && !_.isEmpty(blogList) && (
        <div style={{ padding: '0px 24px' }}>
          <CardList list={blogList} type={'blog'} mustHighlight />
          <GrayButton
            style={{ marginTop: '24px' }}
            onClick={() => onChangeTab(1)}
          >{`블로그 사례 ${blogCaseNumber}건 더보기`}</GrayButton>
        </div>
      )}
      <MobileCaseNumberInfo caseName={'동영상 사례'} caseNumber={videoCaseNumber} isBorder={videoCaseNumber === 0} />
      {videoCaseNumber > 0 && !_.isEmpty(videoList) && (
        <div style={{ padding: '0px 24px' }}>
          <CardList list={videoList} type={'video'} mustHighlight />
          <GrayButton
            style={{ margin: '24px 0px' }}
            onClick={() => onChangeTab(2)}
          >{`동영상 사례 ${videoCaseNumber}건 더보기`}</GrayButton>
        </div>
      )}
      <div style={{ padding: '0px 24px' }}>{blogCaseNumber === 0 && videoCaseNumber === 0 && <RecommendKeyword />}</div>
    </>
  )
}

export default MobileTotalResult
