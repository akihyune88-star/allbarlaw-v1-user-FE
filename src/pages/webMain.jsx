//* react core
import { useState } from 'react'

//* external

//* internal
import { LegalCase, WebMainTop } from '../components/organisms'
import { CATEGORY } from '../constants'
import RecomendationCase from '../components/organisms/Main/RecommendationCase'

const WebMain = () => {
  const [selectedCategory, setSelectedCategory] = useState(CATEGORY[0].categoryName)
  const [selectedSubCategory, setSelectedSubCategory] = useState('')

  const handleCategoryChange = category => {
    setSelectedCategory(category)
  }

  const handleSubCategoryChange = subCategoryIdx => {
    setSelectedSubCategory(subCategoryIdx)
  }

  return (
    <div style={{ width: '100%' }}>
      <WebMainTop
        selectedCategory={selectedCategory}
        onCategoryChange={handleCategoryChange}
        selectedSubCategory={selectedSubCategory}
        onSubCategoryChange={handleSubCategoryChange}
        list={BlogList}
      />
      <RecomendationCase list={BlogList} />
      <LegalCase caseInfo={'Video Case'} description={'올바른 법률정보 사례 영상'} list={VideoList} isVideo />
    </div>
  )
}

export default WebMain

const BlogList = [
  {
    id: 3,
    title: '보이스피싱 인출책에 대한 검찰 단계에서 무혐의 처분을 받아낸 사례',
    aiContent: 'AI로 요약된 내용이 나옵니다',
    originalContent:
      '본문입니다본문입니다본문입니다본문입니다본문입니다본문입니다본문입니다본문입니다본문입니다본문입니다',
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
    originalContent:
      '본문입니다본문입니다본문입니다본문입니다본문입니다본문입니다본문입니다본문입니다본문입니다본문입니다',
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
    originalContent:
      '본문입니다본문입니다본문입니다본문입니다본문입니다본문입니다본문입니다본문입니다본문입니다본문입니다',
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
    originalContent:
      '본문입니다본문입니다본문입니다본문입니다본문입니다본문입니다본문입니다본문입니다본문입니다본문입니다',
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
    id: 3,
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
    id: 4,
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
]
