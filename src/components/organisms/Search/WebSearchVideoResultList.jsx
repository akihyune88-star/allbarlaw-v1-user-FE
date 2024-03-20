//* react core
import { useEffect } from 'react'

//* external
import { keyframes, styled } from 'styled-components'
import { useSnapshot } from 'valtio'

//* internal
import { VALTIO } from '../../../constants/valtio'
import { MAZE_FONT, MEDIA_QUERY } from '../../../constants'
import { RecommendCase, RecommendKeyword, VideoCard } from '../../molecules'
import { GrayButton } from '../../atoms'
import { searchApi } from '../../../api'
import { Loader } from '../../../assets/images'

const WebSearchVideoResultList = () => {
  const { searchValue } = useSnapshot(VALTIO.SEARCH_VALUE)
  const { videoCases } = useSnapshot(VALTIO.SEARCH_RESULT)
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
      <CaseNumberDiv>{`총 ${465}개 검색결과`}</CaseNumberDiv>
      {/* { TODO : 추후 총 검색 결과로 분기치기} */}
      {isLoading && <LoaderImg src={Loader} alt='Loader' />}
      {videoCases.length ? (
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
              />
            ))}
          </ResultGridDiv>
          <GrayButton onClick={clickOtherButtonHandler}>{`동영상 더보기 (${videoCases.length}/${50})`}</GrayButton>
        </>
      ) : (
        <>
          <RecommendKeyword style={{ marginTop: '138px' }} />
          <RecommendCase />
        </>
      )}
    </ContainerDiv>
  )
}

export default WebSearchVideoResultList

const ContainerDiv = styled.div`
  padding: 0px 110px 80px;
`

const Animation = keyframes`
  0% {
    transform: rotate(0deg);
  }

  100% {
    transform: rotate(360deg);
  }
`

const LoaderImg = styled.img`
  width: 160px;
  height: 160px;
  margin: 60px;
  animation: ${Animation} 1.5s linear infinite;

  ${MEDIA_QUERY.mobile} {
    width: 120px;
    height: 120px;
    margin: 40px 0 0;
  }
`

const CaseNumberDiv = styled.div`
  ${MAZE_FONT.CAPTION_LG_14B}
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
