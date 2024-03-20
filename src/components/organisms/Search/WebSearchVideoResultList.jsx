//* react core
import { useEffect } from 'react'

//* external
import styled from 'styled-components'
import { useSnapshot } from 'valtio'

//* internal
import { VALTIO } from '../../../constants/valtio'
import { MAZE_FONT } from '../../../constants'
import { RecommendCase, RecommendKeyword, VideoCard } from '../../molecules'
import { GrayButton } from '../../atoms'

const WebSearchVideoResultList = () => {
  const { searchValue } = useSnapshot(VALTIO.SEARCH_VALUE)
  //* TODO : isSearching 여부로 로딩 컴포넌트 보여주기
  const { isSearching } = useSnapshot(VALTIO.IS_SEARCHING)

  useEffect(() => {
    window.scrollTo(0, 0)
    //* TODO : 검색 API 호출. 호출 후 isSearching false로 변경
  }, [])

  return (
    <ContainerDiv>
      <CaseNumberDiv>{`총 ${465}개 검색결과`}</CaseNumberDiv>
      <ResultGridDiv>
        {VideoList.map(item => (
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
      <GrayButton>{`동영상 더보기 (${12}/${50})`}</GrayButton>
      {/* <RecommendKeyword style={{ marginTop: '138px' }} />
      <RecommendCase /> */}
    </ContainerDiv>
  )
}

export default WebSearchVideoResultList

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
  grid-template-columns: repeat(3, 1fr);
  grid-template-rows: repeat(4, auto);
  gap: 20px;
  margin-bottom: 32px;
`

const VideoList = [
  {
    id: 1,
    title: '제목 1',
    thumbnail:
      'https://i.ytimg.com/vi/zsihnXyBkoY/hqdefault.jpg?sqp=-oaymwEcCPYBEIoBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLAYOy8Sp3KZKHcJOFVu3EE4BgJ4PQ',
    isCertified: true,
    isLiked: true,
    likesCount: 100,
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
    likesCount: 100,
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
    likesCount: 100,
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
    likesCount: 100,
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
    likesCount: 100,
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
    likesCount: 100,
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
    likesCount: 100,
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
    likesCount: 100,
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
    likesCount: 100,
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
    likesCount: 100,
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
    likesCount: 100,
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
    likesCount: 100,
    viewCount: 99,
    categoryId: 1,
    categoryName: '재산범죄',
    subcategoryId: 1,
    subcategoryName: '횡령/배임',
    publishedAt: '2024-03-07T06:18:38.553Z',
  },
]
