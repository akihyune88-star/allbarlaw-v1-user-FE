//* react core
import { useEffect } from 'react'

//* external
import _ from 'lodash'
import { styled } from 'styled-components'
import { useSnapshot } from 'valtio'

//* internal
import { VALTIO } from '../../../constants/valtio'
import { MAZE_FONT } from '../../../constants'
import { BlogCard, RecommendCase, RecommendKeyword } from '../../molecules'
import { GrayButton, Loading } from '../../atoms'
import { searchApi } from '../../../api'
import { setBlogLikeHandler } from '../../../Helpers'

const WebSearchBlogResultList = () => {
  const { searchValue } = useSnapshot(VALTIO.SEARCH_VALUE)
  const { blogCases, blogCaseCount } = useSnapshot(VALTIO.SEARCH_RESULT)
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
      <CaseNumberDiv>{`총 ${blogCaseCount}개 검색결과`}</CaseNumberDiv>
      {isLoading ? (
        <Loading webSize='140px' style={{ marginTop: '15%', marginLeft: '45%' }} />
      ) : (
        <>
          {blogCaseCount > 0 && !_.isEmpty(blogCases) && (
            <>
              <ResultGridDiv>
                {blogCases.map(item => (
                  <BlogCard
                    key={item.id}
                    categoryName={item.categoryName}
                    subcategoryName={item.subcategoryName}
                    thumbnail={item.thumbnail}
                    isLiked={item.isLiked}
                    likesCount={item.likesCount}
                    title={item.title}
                    aiContent={item.aiContent}
                    id={item.id}
                    mustHighlight
                    searchValue={searchValue}
                    clickLikeFn={() => setBlogLikeHandler(item.id, VALTIO.SEARCH_RESULT)}
                  />
                ))}
              </ResultGridDiv>
              {blogCases.length < blogCaseCount && (
                <GrayButton
                  style={{ margin: '24px 0px' }}
                  onClick={clickOtherButtonHandler}
                >{`블로그 더보기 (${blogCases.length}/${blogCaseCount})`}</GrayButton>
              )}
            </>
          )}
          {!blogCaseCount && _.isEmpty(blogCases) && (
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

export default WebSearchBlogResultList

const ContainerDiv = styled.div`
  padding: 0px 110px 80px;
`

const CaseNumberDiv = styled.div`
  ${MAZE_FONT.BODY_SM_16B}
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
