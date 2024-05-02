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
import { VALTIO } from '../../../constants/valtio'
import { setBlogLikeHandler, setVideoLikeHandler } from '../../../Helpers'

const RecommendCase = ({ isBlogMobile = false }) => {
  const { recommendedBlogCases, recommendedVideoCases } = useSnapshot(VALTIO.SEARCH_RESULT)

  const { isMobile } = useMediaQuery()
  const { pathname } = useLocation()

  const isBlog = isMobile ? isBlogMobile : pathname === ROUTES.CASE_LIST
  return (
    <RecommendWrapperDiv>
      <div style={{ ...(isMobile ? MAZE_FONT.CAPTION_LG_14B : MAZE_FONT.BODY_LG_18B) }}>이런 사례는 어때요?</div>
      <RecommendListDiv $isBlog={isBlog}>
        {isBlog
          ? recommendedBlogCases.map(item => (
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
                clickLikeFn={() => setBlogLikeHandler(item.id, VALTIO.SEARCH_RESULT)}
              />
            ))
          : recommendedVideoCases.map(item => (
              <VideoCard
                key={item.id}
                categoryName={item.categoryName}
                subcategoryName={item.subcategoryName}
                thumbnail={item.thumbnail}
                isLiked={item.isLiked}
                likesCount={item.likeCount}
                title={item.title}
                id={item.id}
                clickLikeFn={() => setVideoLikeHandler(item.id, VALTIO.SEARCH_RESULT)}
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
  grid-template-columns: repeat(2, 1fr);
  grid-template-rows: repeat(4, auto);
  gap: 20px;

  @media (max-width: ${BREAK_POINT.MOBILE}px) {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
  }
`
