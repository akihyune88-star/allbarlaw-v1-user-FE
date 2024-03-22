//* external
import { css, styled } from 'styled-components'
import { useLocation } from 'react-router-dom'

//* internal
import BlogCard from '../BlogCard'
import { MAZE_COLOR, MAZE_FONT, MEDIA_QUERY, ROUTES } from '../../../constants'
import { getBlogListApi, getBlogVideoApi } from '../../../api'
import { useParamValtio } from '../../../hooks'
import VideoCard from '../VideoCard'
import { setBlogLikeHandler, setVideoLikeHandler } from '../../../Helpers'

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
    <ContainerDiv $isBlog={isBlog}>
      {blogCases.map(item =>
        isBlog ? (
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
            likeSubmitHandler={setBlogLikeHandler}
          />
        ) : (
          <VideoCard
            key={item.id}
            categoryName={item.categoryName}
            subcategoryName={item.subcategoryName}
            thumbnail={item.thumbnail}
            isLiked={item.isLiked}
            likesCount={item.likesCount}
            title={item.title}
            id={item.id}
            likeSubmitHandler={setVideoLikeHandler}
          />
        )
      )}
      {otherBlogCasesLength !== 0 && (
        <OtherButton onClick={clickOtherButtonHandler}>
          {isBlog ? '블로그' : '동영상'} 더보기 ({blogCases.length}/{totalCaseCount})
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

  ${({ $isBlog }) =>
    !$isBlog &&
    css`
      display: grid;
      grid-template-columns: repeat(3, 1fr);

      ${MEDIA_QUERY.mobile} {
        display: flex;
      }
    `}
`

const OtherButton = styled.button`
  ${MAZE_FONT.CAPTION_SM_12M};
  color: ${MAZE_COLOR.GREY500};
  background-color: ${MAZE_COLOR.GREY50};
  padding: 8px;
  border-radius: 100px;
  grid-column: 1/4;
`

export default BlogList
