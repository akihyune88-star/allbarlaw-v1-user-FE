//* react core
import { useEffect } from 'react'

//* external
import _ from 'lodash'
import { styled } from 'styled-components'
import { useSnapshot } from 'valtio'

//* internal
import { VALTIO } from '../../../constants/valtio'
import { MAZE_FONT } from '../../../constants'
import { RecommendCase, RecommendKeyword, VideoCard } from '../../molecules'
import { GrayButton, Loading } from '../../atoms'
import { searchApi } from '../../../api'
import { setVideoLikeHandler } from '../../../Helpers'

const WebSearchVideoResultList = () => {
  const { searchValue } = useSnapshot(VALTIO.SEARCH_VALUE)
  const { videoCases, videoCaseCount } = useSnapshot(VALTIO.SEARCH_RESULT)
  const { isLoading } = useSnapshot(VALTIO.LOADING)

  useEffect(() => {
    window.scrollTo(0, 0)
    searchApi(searchValue, 'video')
  }, [searchValue])

  const clickOtherButtonHandler = () => {
    searchApi(searchValue, 'video', true)
  }

  return (
    <ContainerDiv>
      <CaseNumberDiv>{`총 ${videoCaseCount}개 검색결과`}</CaseNumberDiv>
      {isLoading ? (
        <Loading webSize='140px' style={{ marginTop: '15%', marginLeft: '45%' }} />
      ) : (
        <>
          {videoCaseCount > 0 && !_.isEmpty(videoCases) && (
            <>
              <ResultGridDiv>
                {videoCases.map(item => (
                  <VideoCard
                    key={item.id}
                    categoryName={item.categoryName}
                    subcategoryName={item.subcategoryName}
                    thumbnail={item.thumbnail}
                    isLiked={item.isLiked}
                    likesCount={item.likesCount}
                    title={item.title}
                    id={item.id}
                    mustHighlight
                    searchValue={searchValue}
                    clickLikeFn={() => setVideoLikeHandler(item.id, VALTIO.SEARCH_RESULT)}
                  />
                ))}
              </ResultGridDiv>
              {videoCases.length < videoCaseCount && (
                <GrayButton
                  style={{ margin: '24px 0px' }}
                  onClick={clickOtherButtonHandler}
                >{`동영상 더보기 (${videoCases.length}/${videoCaseCount})`}</GrayButton>
              )}
            </>
          )}
          {!videoCaseCount && _.isEmpty(videoCases) && (
            <>
              <RecommendKeyword style={{ marginTop: '138px' }} />
              <RecommendCase />
            </>
          )}
        </>
      )}
    </ContainerDiv>
  )
}

export default WebSearchVideoResultList

const ContainerDiv = styled.div`
  width: 100%;
  padding: 0px 110px 80px;
`

const CaseNumberDiv = styled.div`
  ${MAZE_FONT.BODY_SM_16B}
  padding: 24px 0px;
`

const ResultGridDiv = styled.div`
  width: 100%;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  grid-template-rows: repeat(4, auto);
  gap: 20px;
  margin-bottom: 32px;
`
