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

const VideoSearchResult = () => {
  const { videoCaseCount, videoCases } = useSnapshot(VALTIO.SEARCH_RESULT)
  const { searchValue } = useSnapshot(VALTIO.SEARCH_VALUE)
  const { isMobile } = useMediaQuery()

  useEffect(() => {
    window.scrollTo(0, 0)
    searchApi(searchValue, 'video')
  }, [searchValue])

  const clickOtherButtonHandler = () => {
    searchApi(searchValue, 'video', true)
  }

  return (
    <>
      <MobileCaseNumberInfo caseName={'동영상 사례'} caseNumber={videoCaseCount ?? 0} isBorder={!videoCaseCount} />
      {videoCaseCount > 0 && !_.isEmpty(videoCases) && (
        <>
          <CardList list={videoCases} type={'video'} mustHighlight valtio={VALTIO.SEARCH_RESULT} />
          {videoCases.length < videoCaseCount && (
            <GrayButton
              style={{ margin: isMobile ? 24 : '24px 0px' }}
              onClick={clickOtherButtonHandler}
            >{`동영상 더보기 (${videoCases.length}/${videoCaseCount})`}</GrayButton>
          )}
        </>
      )}
      {!videoCaseCount && _.isEmpty(videoCases) && (
        <>
          <RecommendKeyword isBorder />
          {/* <RecommendCase /> */}
        </>
      )}
    </>
  )
}

export default VideoSearchResult

const RecommendWrapperDiv = styled.div`
  padding: 0px 24px;
`
