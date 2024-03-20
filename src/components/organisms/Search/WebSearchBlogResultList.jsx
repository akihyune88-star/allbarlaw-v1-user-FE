//* react core
import { useEffect } from 'react'

//* external
import { keyframes, styled } from 'styled-components'
import { useSnapshot } from 'valtio'

//* internal
import { VALTIO } from '../../../constants/valtio'
import { MAZE_FONT, MEDIA_QUERY } from '../../../constants'
import { BlogCard, RecommendCase, RecommendKeyword } from '../../molecules'
import { GrayButton } from '../../atoms'
import { searchApi } from '../../../api'
import { Loader } from '../../../assets/images'

const WebSearchBlogResultList = () => {
  const { searchValue } = useSnapshot(VALTIO.SEARCH_VALUE)
  const { blogCases } = useSnapshot(VALTIO.SEARCH_RESULT)
  const { isLoading } = useSnapshot(VALTIO.LOADING)

  useEffect(() => {
    window.scrollTo(0, 0)
    searchApi(searchValue, 'blog')
  }, [searchValue])

  const clickOtherButtonHandler = () => {
    searchApi(searchValue, 'blog', true)
  }

  return (
    <ContainerDiv>
      <CaseNumberDiv>{`총 ${465}개 검색결과`}</CaseNumberDiv>
      {isLoading && <LoaderImg src={Loader} alt='Loader' />}
      {/* { TODO : 추후 총 검색 결과로 분기치기} */}
      {blogCases.length ? (
        <>
          <ResultGridDiv>
            {blogCases.map(item => (
              <BlogCard
                key={item.id}
                categoryName={item.categoryName}
                subcategoryName={item.subcategoryName}
                thumbnail={item.thumbnail}
                isLike={item.isLiked}
                likesCount={item.likesCount}
                title={item.title}
                aiContent={item.aiContent}
                id={item.id}
                mustHighlight
                searchValue={searchValue}
              />
            ))}
          </ResultGridDiv>
          <GrayButton onClick={clickOtherButtonHandler}>{`블로그 더보기 (${blogCases.length}/${50})`}</GrayButton>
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

export default WebSearchBlogResultList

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
  animation: ${Animation} 1.5s linear infinite;

  ${MEDIA_QUERY.mobile} {
    width: 120px;
    height: 120px;
  }
`

const CaseNumberDiv = styled.div`
  ${MAZE_FONT.CAPTION_LG_14B}
  padding: 24px 0px;
`

const ResultGridDiv = styled.div`
  width: 100%;
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  grid-template-rows: repeat(4, auto);
  gap: 20px;
  margin-bottom: 32px;
`
