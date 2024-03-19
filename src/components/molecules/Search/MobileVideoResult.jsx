//* react core

//* external
import _ from 'lodash'
import styled from 'styled-components'

//* internal
import { GrayButton, MobileCaseNumberInfo } from '../../atoms'
import CardList from '../CardList'
import RecommendKeyword from './RecommendKeyword'
import RecommendCase from './RecommendCase'

const MobileVideoResult = ({ videoList = [], videoCaseNumber }) => {
  return (
    <>
      <MobileCaseNumberInfo caseName={'동영상 사례'} caseNumber={videoCaseNumber} isBorder={videoCaseNumber === 0} />
      {videoCaseNumber > 0 && !_.isEmpty(videoList) ? (
        <div style={{ padding: '0px 24px' }}>
          <CardList list={videoList} type={'video'} mustHighlight />
          <GrayButton style={{ margin: '24px 0px' }} onClick={() => onChangeTab(2)}>{`동영상 사례 ${
            videoCaseNumber - 3
          }건 더보기`}</GrayButton>
        </div>
      ) : (
        <RecommendWrapperDiv>
          <RecommendKeyword isBorder />
          <RecommendCase />
        </RecommendWrapperDiv>
      )}
    </>
  )
}

export default MobileVideoResult

const RecommendWrapperDiv = styled.div`
  padding: 0px 24px;
`
