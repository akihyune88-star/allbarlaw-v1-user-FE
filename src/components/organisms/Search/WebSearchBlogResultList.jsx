//* react core
import { useEffect } from 'react'

//* external
import styled from 'styled-components'
import { useSnapshot } from 'valtio'

//* internal
import { VALTIO } from '../../../constants/valtio'
import { MAZE_FONT } from '../../../constants'
import { BlogCard, SearchRecommend } from '../../molecules'
import { GrayButton } from '../../atoms'
import { useMediaQuery } from '../../../hooks'

const WebSearchBlogResultList = () => {
  const { searchValue } = useSnapshot(VALTIO.SEARCH_VALUE)
  const { isMobile } = useMediaQuery()

  useEffect(() => {
    window.scrollTo(0, 0)
    //* TODO : 검색 API 호출
  }, [])

  return (
    <ContainerDiv>
      <CaseNumberDiv>{`총 ${465}개 검색결과`}</CaseNumberDiv>
      <ResultGridDiv>
        {BlogList.map(item => (
          <BlogCard
            key={item.id}
            categoryName={item.categoryName}
            subcategoryName={item.subcategoryName}
            thumbnail={item.thumbnail}
            isLike={item.isLiked}
            likesCount={item.likesCount}
            title={item.title}
            aiContent={item.aiContent}
          />
        ))}
      </ResultGridDiv>
      <GrayButton>{`블로그 더보기 (${12}/${50})`}</GrayButton>
      {/* <SearchRecommend /> */}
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

const BlogList = [
  {
    id: 1,
    title: '보이스피싱 인출책에 대한 검찰 단계에서 무혐의 처분을 받아낸 사례',
    aiContent: 'AI로 요약된 내용이 나옵니다',
    aiContent: '본문입니다본문입니다본문입니다본문입니다본문입니다본문입니다본문입니다본문입니다본문입니다본문입니다',
    thumbnail: 'https://allbarlaw-bucket.s3.ap-northeast-2.amazonaws.com/allbarlaw/icons/iptime+5.png',
    isCertified: false,
    isLiked: false,
    likesCount: 333,
    viewCount: 1234,
    categoryId: 1,
    categoryName: '재산범죄',
    subcategoryId: 1,
    subcategoryName: '횡령/배임',
    publishedAt: '2024-03-07T06:18:38.553Z',
  },
  {
    id: 2,
    title: '보이스피싱 인출책에 대한 검찰 단계에서 무혐의 처분을 받아낸 사례',
    aiContent: 'AI로 요약된 내용이 나옵니다',
    aiContent: '본문입니다본문입니다본문입니다본문입니다본문입니다본문입니다본문입니다본문입니다본문입니다본문입니다',
    thumbnail: 'https://allbarlaw-bucket.s3.ap-northeast-2.amazonaws.com/allbarlaw/icons/iptime+5.png',
    isCertified: false,
    isLiked: false,
    likesCount: 333,
    viewCount: 1234,
    categoryId: 1,
    categoryName: '재산범죄',
    subcategoryId: 1,
    subcategoryName: '횡령/배임',
    publishedAt: '2024-03-07T06:18:38.553Z',
  },
  {
    id: 3,
    title: '보이스피싱 인출책에 대한 검찰 단계에서 무혐의 처분을 받아낸 사례',
    aiContent: 'AI로 요약된 내용이 나옵니다',
    aiContent: '본문입니다본문입니다본문입니다본문입니다본문입니다본문입니다본문입니다본문입니다본문입니다본문입니다',
    thumbnail: 'https://allbarlaw-bucket.s3.ap-northeast-2.amazonaws.com/allbarlaw/icons/iptime+5.png',
    isCertified: false,
    isLiked: false,
    likesCount: 333,
    viewCount: 1234,
    categoryId: 1,
    categoryName: '재산범죄',
    subcategoryId: 1,
    subcategoryName: '횡령/배임',
    publishedAt: '2024-03-07T06:18:38.553Z',
  },
  {
    id: 4,
    title: '보이스피싱 인출책에 대한 검찰 단계에서 무혐의 처분을 받아낸 사례',
    aiContent: 'AI로 요약된 내용이 나옵니다',
    aiContent: '본문입니다본문입니다본문입니다본문입니다본문입니다본문입니다본문입니다본문입니다본문입니다본문입니다',
    thumbnail: 'https://allbarlaw-bucket.s3.ap-northeast-2.amazonaws.com/allbarlaw/icons/iptime+5.png',
    isCertified: false,
    isLiked: false,
    likesCount: 333,
    viewCount: 1234,
    categoryId: 1,
    categoryName: '재산범죄',
    subcategoryId: 1,
    subcategoryName: '횡령/배임',
    publishedAt: '2024-03-07T06:18:38.553Z',
  },
  {
    id: 5,
    title: '보이스피싱 인출책에 대한 검찰 단계에서 무혐의 처분을 받아낸 사례',
    aiContent: 'AI로 요약된 내용이 나옵니다',
    aiContent: '본문입니다본문입니다본문입니다본문입니다본문입니다본문입니다본문입니다본문입니다본문입니다본문입니다',
    thumbnail: 'https://allbarlaw-bucket.s3.ap-northeast-2.amazonaws.com/allbarlaw/icons/iptime+5.png',
    isCertified: false,
    isLiked: false,
    likesCount: 333,
    viewCount: 1234,
    categoryId: 1,
    categoryName: '재산범죄',
    subcategoryId: 1,
    subcategoryName: '횡령/배임',
    publishedAt: '2024-03-07T06:18:38.553Z',
  },
  {
    id: 6,
    title: '보이스피싱 인출책에 대한 검찰 단계에서 무혐의 처분을 받아낸 사례',
    aiContent: 'AI로 요약된 내용이 나옵니다',
    aiContent: '본문입니다본문입니다본문입니다본문입니다본문입니다본문입니다본문입니다본문입니다본문입니다본문입니다',
    thumbnail: 'https://allbarlaw-bucket.s3.ap-northeast-2.amazonaws.com/allbarlaw/icons/iptime+5.png',
    isCertified: false,
    isLiked: false,
    likesCount: 333,
    viewCount: 1234,
    categoryId: 1,
    categoryName: '재산범죄',
    subcategoryId: 1,
    subcategoryName: '횡령/배임',
    publishedAt: '2024-03-07T06:18:38.553Z',
  },
  {
    id: 7,
    title: '보이스피싱 인출책에 대한 검찰 단계에서 무혐의 처분을 받아낸 사례',
    aiContent: 'AI로 요약된 내용이 나옵니다',
    aiContent: '본문입니다본문입니다본문입니다본문입니다본문입니다본문입니다본문입니다본문입니다본문입니다본문입니다',
    thumbnail: 'https://allbarlaw-bucket.s3.ap-northeast-2.amazonaws.com/allbarlaw/icons/iptime+5.png',
    isCertified: false,
    isLiked: false,
    likesCount: 333,
    viewCount: 1234,
    categoryId: 1,
    categoryName: '재산범죄',
    subcategoryId: 1,
    subcategoryName: '횡령/배임',
    publishedAt: '2024-03-07T06:18:38.553Z',
  },
  {
    id: 8,
    title: '보이스피싱 인출책에 대한 검찰 단계에서 무혐의 처분을 받아낸 사례',
    aiContent: 'AI로 요약된 내용이 나옵니다',
    aiContent: '본문입니다본문입니다본문입니다본문입니다본문입니다본문입니다본문입니다본문입니다본문입니다본문입니다',
    thumbnail: 'https://allbarlaw-bucket.s3.ap-northeast-2.amazonaws.com/allbarlaw/icons/iptime+5.png',
    isCertified: false,
    isLiked: false,
    likesCount: 333,
    viewCount: 1234,
    categoryId: 1,
    categoryName: '재산범죄',
    subcategoryId: 1,
    subcategoryName: '횡령/배임',
    publishedAt: '2024-03-07T06:18:38.553Z',
  },
]
