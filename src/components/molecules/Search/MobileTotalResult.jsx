//* react core

//* external
import _ from 'lodash'
import styled from 'styled-components'

//* internal
import { GrayButton, MobileCaseNumberInfo } from '../../atoms'
import CardList from '../CardList'
import { MAZE_COLOR } from '../../../constants'
import RecommendKeyword from './RecommendKeyword'

const MobileTotalResult = ({ blogList = [], blogCaseNumber, videoList = [], videoCaseNumber, onChangeTab }) => {
  return (
    <ContainerDiv>
      <MobileCaseNumberInfo caseName={'블로그 사례'} caseNumber={blogCaseNumber} />
      {blogCaseNumber > 0 && !_.isEmpty(blogList) ? (
        <>
          <CardList list={blogList} type={'blog'} />
          <GrayButton style={{ marginTop: '24px' }} onClick={() => onChangeTab(1)}>{`블로그 사례 ${
            blogCaseNumber - 3
          }건 더보기`}</GrayButton>
        </>
      ) : (
        <Hr />
      )}
      <MobileCaseNumberInfo caseName={'동영상 사례'} caseNumber={videoCaseNumber} />
      {videoCaseNumber > 0 && !_.isEmpty(videoList) ? (
        <>
          <CardList list={videoList} type={'video'} />
          <GrayButton style={{ margin: '24px 0px' }} onClick={() => onChangeTab(2)}>{`동영상 사례 ${
            videoCaseNumber - 3
          }건 더보기`}</GrayButton>
        </>
      ) : (
        <Hr />
      )}
      {blogCaseNumber === 0 && videoCaseNumber === 0 && <RecommendKeyword />}
    </ContainerDiv>
  )
}

export default MobileTotalResult

const ContainerDiv = styled.div`
  padding: 0px 24px;
`

const Hr = styled.hr`
  border: none;
  border-bottom: 1px solid ${MAZE_COLOR.GREY100};
  margin: 40px 0px;
`
