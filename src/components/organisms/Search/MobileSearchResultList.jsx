//* react core
import { useState, useEffect } from 'react'

//* external

//* internal
import { MobileBlogResult, MobileTotalResult, MobileVideoResult } from '../../molecules'
import { MobileTab } from '../../atoms'
import { VALTIO } from '../../../constants/valtio'

//* 진입하면 검색 API 호출하고, 검색 결과 나올 때까지 로딩 스피너 띄우기

const MobileSearchResultList = () => {
  const [selectedTab, setSelectedTab] = useState(0)
  const { searchValue } = useState(VALTIO.SEARCH_VALUE)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [selectedTab])

  const handleChangeTab = tab => {
    setSelectedTab(tab)
  }

  return (
    <div style={{ width: '100%' }}>
      <MobileTab selectedTab={selectedTab} setSelectedTab={setSelectedTab} />
      {selectedTab === 0 ? (
        <MobileTotalResult
          blogList={BlogList}
          blogCaseNumber={100}
          videoList={VideoList}
          videoCaseNumber={100}
          onChangeTab={handleChangeTab}
        />
      ) : selectedTab === 1 ? (
        <MobileBlogResult blogList={BlogList} blogCaseNumber={100} />
      ) : (
        <MobileVideoResult videoList={VideoList} videoCaseNumber={100} />
      )}
    </div>
  )
}

export default MobileSearchResultList

const BlogList = [
  {
    id: 1,
    title: '보이스피싱 인출책에 대한 검찰 단계에서 무혐의 처분을 받아낸 사례',
    aiContent: 'AI로 요약된 내용이 나옵니다',
    aiContent: '본문입니다본문입니다본문입니다본문입니다본문입니다본문입니다본문입니다본문입니다본문입니다본문입니다',
    thumbnail: 'https://d2v80xjmx68n4w.cloudfront.net/gigs/5q5xv1701939924.jpg',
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
    thumbnail: 'https://d2v80xjmx68n4w.cloudfront.net/gigs/5q5xv1701939924.jpg',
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
    thumbnail: 'https://d2v80xjmx68n4w.cloudfront.net/gigs/5q5xv1701939924.jpg',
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
    thumbnail: 'https://d2v80xjmx68n4w.cloudfront.net/gigs/5q5xv1701939924.jpg',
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
    thumbnail: 'https://d2v80xjmx68n4w.cloudfront.net/gigs/5q5xv1701939924.jpg',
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
    thumbnail: 'https://d2v80xjmx68n4w.cloudfront.net/gigs/5q5xv1701939924.jpg',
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
    thumbnail: 'https://d2v80xjmx68n4w.cloudfront.net/gigs/5q5xv1701939924.jpg',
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
    thumbnail: 'https://d2v80xjmx68n4w.cloudfront.net/gigs/5q5xv1701939924.jpg',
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
    id: 3,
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
]
