//* react core
import { useEffect } from 'react'

//* external
import _ from 'lodash'
import { useSnapshot } from 'valtio'

//* internal
import { GrayButton, Loading, MobileCaseNumberInfo } from '../../atoms'
import CardList from '../CardList'
import RecommendKeyword from './RecommendKeyword'
import { VALTIO } from '../../../constants/valtio'
import { searchApi } from '../../../api'

const MobileTotalResult = ({ onChangeTab }) => {
  const { blogCaseCount, blogCases, videoCaseCount, videoCases } = useSnapshot(VALTIO.SEARCH_RESULT)
  const { searchValue } = useSnapshot(VALTIO.SEARCH_VALUE)
  const { isLoading } = useSnapshot(VALTIO.LOADING)

  useEffect(() => {
    window.scrollTo(0, 0)
    searchApi(searchValue, '')
  }, [searchValue])

  return (
    <>
      {isLoading ? (
        <Loading mobileSize='60px' style={{ marginTop: '40%', marginLeft: '45%' }} />
      ) : (
        <>
          <MobileCaseNumberInfo caseName={'블로그 사례'} caseNumber={blogCaseCount} isBorder={!blogCaseCount} />
          {blogCaseCount > 0 && !_.isEmpty(blogCases) && (
            <div style={{ padding: '0px 24px' }}>
              <CardList list={blogCases} type={'blog'} mustHighlight />
              <GrayButton
                style={{ marginTop: '24px' }}
                onClick={() => onChangeTab(1)}
              >{`블로그 사례 ${blogCaseCount}건 더보기`}</GrayButton>
            </div>
          )}
          <MobileCaseNumberInfo caseName={'동영상 사례'} caseNumber={videoCaseCount} isBorder={!videoCaseCount} />
          {videoCaseCount > 0 && !_.isEmpty(videoCases) && (
            <div style={{ padding: '0px 24px' }}>
              <CardList list={videoCases} type={'video'} mustHighlight />
              <GrayButton
                style={{ margin: '24px 0px' }}
                onClick={() => onChangeTab(2)}
              >{`동영상 사례 ${videoCaseCount}건 더보기`}</GrayButton>
            </div>
          )}
          <div style={{ padding: '0px 24px' }}>{!blogCaseCount && !videoCaseCount && <RecommendKeyword />}</div>
        </>
      )}
    </>
  )
}

export default MobileTotalResult
