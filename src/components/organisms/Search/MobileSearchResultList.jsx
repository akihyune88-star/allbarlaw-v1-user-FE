//* react core
import { useState } from 'react'

//* external
import styled from 'styled-components'

//* internal
import { CardList } from '../../molecules'
import { MobileTab } from '../../atoms'
import { MAZE_FONT, MAZE_COLOR } from '../../../constants'

const MobileSearchResultList = ({ searchResult }) => {
  const [selectedTab, setSelectedTab] = useState(0)

  return (
    <ContainerDiv>
      <MobileTab selectedTab={selectedTab} setSelectedTab={setSelectedTab} />
      {selectedTab < 2 && (
        <>
          <CaseNumberDiv>
            블로그 사례 <span>195건</span>
          </CaseNumberDiv>
          <CardList list={BlogList} type={'blog'} style={{ paddingBottom: selectedTab === 1 ? '20px' : '0px' }} />
        </>
      )}
      {(selectedTab === 0 || selectedTab === 2) && (
        <>
          <CaseNumberDiv>
            동영상 사례 <span>195건</span>
          </CaseNumberDiv>
          <CardList list={VideoList} type={'video'} style={{ paddingBottom: '20px' }} />
        </>
      )}
    </ContainerDiv>
  )
}

export default MobileSearchResultList

const ContainerDiv = styled.div`
  width: 100%;
`

const CaseNumberDiv = styled.div`
  ${MAZE_FONT.BODY_SM_16B}
  padding: 16px 24px;

  span {
    color: ${MAZE_COLOR.MAIN_GREEN};
  }
`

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
    id: 1,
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
]
