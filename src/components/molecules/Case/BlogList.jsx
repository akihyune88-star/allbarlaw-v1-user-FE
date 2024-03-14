//* external
import { styled } from 'styled-components'
import { useLocation } from 'react-router-dom'

//* internal
import BlogCard from '../BlogCard'
import { MAZE_COLOR, MAZE_FONT, ROUTES } from '../../../constants'
import { getBlogListApi, getBlogVideoApi } from '../../../api'
import { useParamValtio } from '../../../hooks'
import VideoCard from '../VideoCard'

const BlogList = () => {
  const { pathname } = useLocation()
  const { blogCases, totalCaseCount, subcategoryId, sort } = useParamValtio()

  const otherBlogCasesLength = totalCaseCount - blogCases.length

  const isBlog = pathname === ROUTES.CASE_LIST

  const clickOtherButtonHandler = () => {
    if (isBlog) {
      getBlogListApi(subcategoryId, sort, true)
    } else {
      getBlogVideoApi(subcategoryId, sort, true)
    }
  }

  return (
    <ContainerDiv>
      {blogCases.map(item =>
        isBlog ? (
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
        ) : (
          <VideoCard
            key={item.id}
            categoryName={item.categoryName}
            subcategoryName={item.subcategoryName}
            thumbnail={item.thumbnail}
            isLike={item.isLiked}
            likesCount={item.likeCount}
            title={item.title}
          />
        )
      )}
      {otherBlogCasesLength !== 0 && (
        <OtherButton onClick={clickOtherButtonHandler}>
          {isBlog ? '블로그' : '동영상'} 더보기 ({blogCases.length}/{totalCaseCount})
          {/* 블로그 더보기 ({otherBlogCasesLength > 5 ? 5 : otherBlogCasesLength}/{totalCaseCount}) */}
        </OtherButton>
      )}
    </ContainerDiv>
  )
}

const ContainerDiv = styled.div`
  padding: 24px 0;
  display: flex;
  flex-direction: column;
  gap: 20px;
`

const OtherButton = styled.button`
  ${MAZE_FONT.CAPTION_SM_12M};
  color: ${MAZE_COLOR.GREY500};
  background-color: ${MAZE_COLOR.GREY50};
  padding: 8px;
  border-radius: 100px;
`

export default BlogList
