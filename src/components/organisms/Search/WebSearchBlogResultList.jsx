//* react core
import { useEffect } from 'react'

//* external
import styled from 'styled-components'
import { useSnapshot } from 'valtio'

//* internal
import { VALTIO } from '../../../constants/valtio'
import { MAZE_FONT } from '../../../constants'
import { BlogCard, RecommendCase, RecommendKeyword } from '../../molecules'
import { GrayButton } from '../../atoms'
import { searchApi } from '../../../api'

const WebSearchBlogResultList = () => {
  const { searchValue } = useSnapshot(VALTIO.SEARCH_VALUE)
  const { blogCases } = useSnapshot(VALTIO.SEARCH_RESULT)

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

// const BlogList = [
//   {
//     id: 1,
//     title: '보이스피싱 인출책에 대한 검찰 단계에서 무혐의 처분을 받아낸 사례',
//     aiContent: 'AI로 요약된 내용이 나옵니다',
//     aiContent: '본문입니다본문입니다본문입니다본문입니다본문입니다본문입니다본문입니다본문입니다본문입니다본문입니다',
//     thumbnail: 'https://d2v80xjmx68n4w.cloudfront.net/gigs/5q5xv1701939924.jpg',
//     isCertified: false,
//     isLiked: false,
//     likesCount: 333,
//     viewCount: 1234,
//     categoryId: 1,
//     categoryName: '재산범죄',
//     subcategoryId: 1,
//     subcategoryName: '횡령/배임',
//     publishedAt: '2024-03-07T06:18:38.553Z',
//   },
//   {
//     id: 2,
//     title: '보이스피싱 인출책에 대한 검찰 단계에서 무혐의 처분을 받아낸 사례',
//     aiContent: 'AI로 요약된 내용이 나옵니다',
//     aiContent: '본문입니다본문입니다본문입니다본문입니다본문입니다본문입니다본문입니다본문입니다본문입니다본문입니다',
//     thumbnail: 'https://d2v80xjmx68n4w.cloudfront.net/gigs/5q5xv1701939924.jpg',
//     isCertified: false,
//     isLiked: false,
//     likesCount: 333,
//     viewCount: 1234,
//     categoryId: 1,
//     categoryName: '재산범죄',
//     subcategoryId: 1,
//     subcategoryName: '횡령/배임',
//     publishedAt: '2024-03-07T06:18:38.553Z',
//   },
//   {
//     id: 3,
//     title: '보이스피싱 인출책에 대한 검찰 단계에서 무혐의 처분을 받아낸 사례',
//     aiContent: 'AI로 요약된 내용이 나옵니다',
//     aiContent: '본문입니다본문입니다본문입니다본문입니다본문입니다본문입니다본문입니다본문입니다본문입니다본문입니다',
//     thumbnail: 'https://d2v80xjmx68n4w.cloudfront.net/gigs/5q5xv1701939924.jpg',
//     isCertified: false,
//     isLiked: false,
//     likesCount: 333,
//     viewCount: 1234,
//     categoryId: 1,
//     categoryName: '재산범죄',
//     subcategoryId: 1,
//     subcategoryName: '횡령/배임',
//     publishedAt: '2024-03-07T06:18:38.553Z',
//   },
//   {
//     id: 4,
//     title: '보이스피싱 인출책에 대한 검찰 단계에서 무혐의 처분을 받아낸 사례',
//     aiContent: 'AI로 요약된 내용이 나옵니다',
//     aiContent: '본문입니다본문입니다본문입니다본문입니다본문입니다본문입니다본문입니다본문입니다본문입니다본문입니다',
//     thumbnail: 'https://d2v80xjmx68n4w.cloudfront.net/gigs/5q5xv1701939924.jpg',
//     isCertified: false,
//     isLiked: false,
//     likesCount: 333,
//     viewCount: 1234,
//     categoryId: 1,
//     categoryName: '재산범죄',
//     subcategoryId: 1,
//     subcategoryName: '횡령/배임',
//     publishedAt: '2024-03-07T06:18:38.553Z',
//   },
//   {
//     id: 5,
//     title: '보이스피싱 인출책에 대한 검찰 단계에서 무혐의 처분을 받아낸 사례',
//     aiContent: 'AI로 요약된 내용이 나옵니다',
//     aiContent: '본문입니다본문입니다본문입니다본문입니다본문입니다본문입니다본문입니다본문입니다본문입니다본문입니다',
//     thumbnail: 'https://d2v80xjmx68n4w.cloudfront.net/gigs/5q5xv1701939924.jpg',
//     isCertified: false,
//     isLiked: false,
//     likesCount: 333,
//     viewCount: 1234,
//     categoryId: 1,
//     categoryName: '재산범죄',
//     subcategoryId: 1,
//     subcategoryName: '횡령/배임',
//     publishedAt: '2024-03-07T06:18:38.553Z',
//   },
//   {
//     id: 6,
//     title: '보이스피싱 인출책에 대한 검찰 단계에서 무혐의 처분을 받아낸 사례',
//     aiContent: 'AI로 요약된 내용이 나옵니다',
//     aiContent: '본문입니다본문입니다본문입니다본문입니다본문입니다본문입니다본문입니다본문입니다본문입니다본문입니다',
//     thumbnail: 'https://d2v80xjmx68n4w.cloudfront.net/gigs/5q5xv1701939924.jpg',
//     isCertified: false,
//     isLiked: false,
//     likesCount: 333,
//     viewCount: 1234,
//     categoryId: 1,
//     categoryName: '재산범죄',
//     subcategoryId: 1,
//     subcategoryName: '횡령/배임',
//     publishedAt: '2024-03-07T06:18:38.553Z',
//   },
//   {
//     id: 7,
//     title: '보이스피싱 인출책에 대한 검찰 단계에서 무혐의 처분을 받아낸 사례',
//     aiContent: 'AI로 요약된 내용이 나옵니다',
//     aiContent: '본문입니다본문입니다본문입니다본문입니다본문입니다본문입니다본문입니다본문입니다본문입니다본문입니다',
//     thumbnail: 'https://d2v80xjmx68n4w.cloudfront.net/gigs/5q5xv1701939924.jpg',
//     isCertified: false,
//     isLiked: false,
//     likesCount: 333,
//     viewCount: 1234,
//     categoryId: 1,
//     categoryName: '재산범죄',
//     subcategoryId: 1,
//     subcategoryName: '횡령/배임',
//     publishedAt: '2024-03-07T06:18:38.553Z',
//   },
//   {
//     id: 8,
//     title: '보이스피싱 인출책에 대한 검찰 단계에서 무혐의 처분을 받아낸 사례',
//     aiContent: 'AI로 요약된 내용이 나옵니다',
//     aiContent: '본문입니다본문입니다본문입니다본문입니다본문입니다본문입니다본문입니다본문입니다본문입니다본문입니다',
//     thumbnail: 'https://d2v80xjmx68n4w.cloudfront.net/gigs/5q5xv1701939924.jpg',
//     isCertified: false,
//     isLiked: false,
//     likesCount: 333,
//     viewCount: 1234,
//     categoryId: 1,
//     categoryName: '재산범죄',
//     subcategoryId: 1,
//     subcategoryName: '횡령/배임',
//     publishedAt: '2024-03-07T06:18:38.553Z',
//   },
// ]
