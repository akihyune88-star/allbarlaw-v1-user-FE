//* react core

//* external
import styled from 'styled-components'
import { useSnapshot } from 'valtio'
import { useLocation } from 'react-router-dom'

//* internal
import { BREAK_POINT, MAZE_FONT, ROUTES } from '../../../constants'
import { useMediaQuery } from '../../../hooks'
import BlogCard from '../BlogCard'
import VideoCard from '../VideoCard'

const RecommendCase = ({ isBlogMobile = false }) => {
  const { isMobile } = useMediaQuery()

  const { pathname } = useLocation()

  const isBlog = isMobile ? isBlogMobile : pathname === ROUTES.CASE_LIST

  return (
    <RecommendWrapperDiv>
      <div style={{ ...(isMobile ? MAZE_FONT.CAPTION_LG_14B : MAZE_FONT.BODY_LG_18B) }}>이런 사례는 어때요?</div>
      <RecommendListDiv $isBlog={isBlog}>
        {isBlog
          ? BlogList.map(item => (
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
              />
            ))
          : VideoList.map(item => (
              <VideoCard
                key={item.id}
                categoryName={item.categoryName}
                subcategoryName={item.subcategoryName}
                thumbnail={item.thumbnail}
                isLike={item.isLiked}
                likesCount={item.likeCount}
                title={item.title}
                id={item.id}
              />
            ))}
      </RecommendListDiv>
    </RecommendWrapperDiv>
  )
}

export default RecommendCase

const RecommendWrapperDiv = styled.div`
  padding: 40px 0px;

  @media (max-width: ${BREAK_POINT.MOBILE}px) {
    padding: 20px 0px;
  }
`

const RecommendListDiv = styled.div`
  margin-top: 20px;
  width: 100%;
  display: grid;
  grid-template-columns: ${({ $isBlog }) => ($isBlog ? 'repeat(2, 1fr)' : 'repeat(3, 1fr)')};
  grid-template-rows: repeat(4, auto);
  gap: 20px;

  @media (max-width: ${BREAK_POINT.MOBILE}px) {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
  }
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

const VideoList = [
  {
    id: 1,
    title: '제목 1',
    thumbnail:
      'https://i.ytimg.com/vi/zsihnXyBkoY/hqdefault.jpg?sqp=-oaymwEcCPYBEIoBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLAYOy8Sp3KZKHcJOFVu3EE4BgJ4PQ',
    isCertified: true,
    isLiked: true,
    likeCount: 100,
    viewCount: 99,
    categoryId: 1,
    categoryName: '재산범죄',
    subcategoryId: 1,
    subcategoryName: '횡령/배임',
    publishedAt: '2024-03-07T06:18:38.553Z',
  },
  {
    id: 2,
    title: '제목 2',
    thumbnail:
      'https://i.ytimg.com/vi/zsihnXyBkoY/hqdefault.jpg?sqp=-oaymwEcCPYBEIoBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLAYOy8Sp3KZKHcJOFVu3EE4BgJ4PQ',
    isCertified: true,
    isLiked: true,
    likeCount: 100,
    viewCount: 99,
    categoryId: 1,
    categoryName: '재산범죄',
    subcategoryId: 1,
    subcategoryName: '횡령/배임',
    publishedAt: '2024-03-07T06:18:38.553Z',
  },
  {
    id: 3,
    title: '제목 3',
    thumbnail:
      'https://i.ytimg.com/vi/zsihnXyBkoY/hqdefault.jpg?sqp=-oaymwEcCPYBEIoBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLAYOy8Sp3KZKHcJOFVu3EE4BgJ4PQ',
    isCertified: true,
    isLiked: true,
    likeCount: 100,
    viewCount: 99,
    categoryId: 1,
    categoryName: '재산범죄',
    subcategoryId: 1,
    subcategoryName: '횡령/배임',
    publishedAt: '2024-03-07T06:18:38.553Z',
  },
  {
    id: 4,
    title: '제목 4',
    thumbnail:
      'https://i.ytimg.com/vi/zsihnXyBkoY/hqdefault.jpg?sqp=-oaymwEcCPYBEIoBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLAYOy8Sp3KZKHcJOFVu3EE4BgJ4PQ',
    isCertified: true,
    isLiked: true,
    likeCount: 100,
    viewCount: 99,
    categoryId: 1,
    categoryName: '재산범죄',
    subcategoryId: 1,
    subcategoryName: '횡령/배임',
    publishedAt: '2024-03-07T06:18:38.553Z',
  },
  {
    id: 5,
    title: '제목 5',
    thumbnail:
      'https://i.ytimg.com/vi/zsihnXyBkoY/hqdefault.jpg?sqp=-oaymwEcCPYBEIoBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLAYOy8Sp3KZKHcJOFVu3EE4BgJ4PQ',
    isCertified: true,
    isLiked: true,
    likeCount: 100,
    viewCount: 99,
    categoryId: 1,
    categoryName: '재산범죄',
    subcategoryId: 1,
    subcategoryName: '횡령/배임',
    publishedAt: '2024-03-07T06:18:38.553Z',
  },
  {
    id: 6,
    title: '제목 6',
    thumbnail:
      'https://i.ytimg.com/vi/zsihnXyBkoY/hqdefault.jpg?sqp=-oaymwEcCPYBEIoBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLAYOy8Sp3KZKHcJOFVu3EE4BgJ4PQ',
    isCertified: true,
    isLiked: true,
    likeCount: 100,
    viewCount: 99,
    categoryId: 1,
    categoryName: '재산범죄',
    subcategoryId: 1,
    subcategoryName: '횡령/배임',
    publishedAt: '2024-03-07T06:18:38.553Z',
  },
  {
    id: 7,
    title: '제목 7',
    thumbnail:
      'https://i.ytimg.com/vi/zsihnXyBkoY/hqdefault.jpg?sqp=-oaymwEcCPYBEIoBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLAYOy8Sp3KZKHcJOFVu3EE4BgJ4PQ',
    isCertified: true,
    isLiked: true,
    likeCount: 100,
    viewCount: 99,
    categoryId: 1,
    categoryName: '재산범죄',
    subcategoryId: 1,
    subcategoryName: '횡령/배임',
    publishedAt: '2024-03-07T06:18:38.553Z',
  },
  {
    id: 8,
    title: '제목 8',
    thumbnail:
      'https://i.ytimg.com/vi/zsihnXyBkoY/hqdefault.jpg?sqp=-oaymwEcCPYBEIoBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLAYOy8Sp3KZKHcJOFVu3EE4BgJ4PQ',
    isCertified: true,
    isLiked: true,
    likeCount: 100,
    viewCount: 99,
    categoryId: 1,
    categoryName: '재산범죄',
    subcategoryId: 1,
    subcategoryName: '횡령/배임',
    publishedAt: '2024-03-07T06:18:38.553Z',
  },
  {
    id: 9,
    title: '제목 9',
    thumbnail:
      'https://i.ytimg.com/vi/zsihnXyBkoY/hqdefault.jpg?sqp=-oaymwEcCPYBEIoBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLAYOy8Sp3KZKHcJOFVu3EE4BgJ4PQ',
    isCertified: true,
    isLiked: true,
    likeCount: 100,
    viewCount: 99,
    categoryId: 1,
    categoryName: '재산범죄',
    subcategoryId: 1,
    subcategoryName: '횡령/배임',
    publishedAt: '2024-03-07T06:18:38.553Z',
  },
  {
    id: 10,
    title: '제목 10',
    thumbnail:
      'https://i.ytimg.com/vi/zsihnXyBkoY/hqdefault.jpg?sqp=-oaymwEcCPYBEIoBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLAYOy8Sp3KZKHcJOFVu3EE4BgJ4PQ',
    isCertified: true,
    isLiked: true,
    likeCount: 100,
    viewCount: 99,
    categoryId: 1,
    categoryName: '재산범죄',
    subcategoryId: 1,
    subcategoryName: '횡령/배임',
    publishedAt: '2024-03-07T06:18:38.553Z',
  },
  {
    id: 11,
    title: '제목 11',
    thumbnail:
      'https://i.ytimg.com/vi/zsihnXyBkoY/hqdefault.jpg?sqp=-oaymwEcCPYBEIoBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLAYOy8Sp3KZKHcJOFVu3EE4BgJ4PQ',
    isCertified: true,
    isLiked: true,
    likeCount: 100,
    viewCount: 99,
    categoryId: 1,
    categoryName: '재산범죄',
    subcategoryId: 1,
    subcategoryName: '횡령/배임',
    publishedAt: '2024-03-07T06:18:38.553Z',
  },
  {
    id: 12,
    title: '제목 12',
    thumbnail:
      'https://i.ytimg.com/vi/zsihnXyBkoY/hqdefault.jpg?sqp=-oaymwEcCPYBEIoBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLAYOy8Sp3KZKHcJOFVu3EE4BgJ4PQ',
    isCertified: true,
    isLiked: true,
    likeCount: 100,
    viewCount: 99,
    categoryId: 1,
    categoryName: '재산범죄',
    subcategoryId: 1,
    subcategoryName: '횡령/배임',
    publishedAt: '2024-03-07T06:18:38.553Z',
  },
]
