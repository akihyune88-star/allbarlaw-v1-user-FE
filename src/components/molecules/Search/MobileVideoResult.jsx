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

const MobileVideoResult = () => {
  const { videoCaseCount, videoCases } = useSnapshot(VALTIO.SEARCH_RESULT)
  const { searchValue } = useSnapshot(VALTIO.SEARCH_VALUE)
  const { isLoading } = useSnapshot(VALTIO.LOADING)

  useEffect(() => {
    window.scrollTo(0, 0)
    searchApi(searchValue, 'video')
  }, [searchValue])

  const clickOtherButtonHandler = () => {
    searchApi(searchValue, 'video', true)
  }

  return (
    <>
      {isLoading ? (
        <Loading mobileSize='60px' style={{ marginTop: '40%', marginLeft: '45%' }} />
      ) : (
        <>
          <MobileCaseNumberInfo caseName={'동영상 사례'} caseNumber={videoCaseCount} isBorder={!videoCaseCount} />
          {videoCaseCount > 0 && !_.isEmpty(videoCases) && (
            <div style={{ padding: '0px 24px' }}>
              <CardList list={videoCases} type={'video'} mustHighlight />
              {videoCases.length < videoCaseCount && (
                <GrayButton
                  style={{ margin: '24px 0px' }}
                  onClick={clickOtherButtonHandler}
                >{`동영상 더보기 (${videoCases.length}/${videoCaseCount})`}</GrayButton>
              )}
            </div>
          )}
          {!videoCaseCount && _.isEmpty(videoCases) && (
            <RecommendWrapperDiv>
              <RecommendKeyword isBorder />
              <RecommendCase />
            </RecommendWrapperDiv>
          )}
        </>
      )}
    </>
  )
}

export default MobileVideoResult

const RecommendWrapperDiv = styled.div`
  padding: 0px 24px;
`
