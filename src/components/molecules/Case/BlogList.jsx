//* external
import { css, styled } from 'styled-components'
import { useLocation } from 'react-router-dom'

//* internal
import BlogCard from '../BlogCard'
import { MAZE_COLOR, MAZE_FONT, MEDIA_QUERY, ROUTES } from '../../../constants'
import { getBlogListApi, getBlogVideoApi } from '../../../api'
import { useMediaQuery, useParamValtio } from '../../../hooks'
import VideoCard from '../VideoCard'
import { Fragment } from 'react'

const BlogList = () => {
  const { pathname } = useLocation()
  const { blogCases, totalCaseCount, subcategoryId, sort } = useParamValtio()
  const { isMobile } = useMediaQuery()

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
      {isBlog
        ? blogCases.map(item => (
            <Fragment key={item.id}>
              <BlogCard
                categoryName={item.categoryName}
                subcategoryName={item.subcategoryName}
                thumbnail={item.thumbnail}
                likesCount={item.likesCount}
                title={item.title}
                aiContent={item.aiContent}
                id={item.id}
                originalContentLength={item.originalContentLength}
              />
              {!isMobile && <SparatorDiv />}
            </Fragment>
          ))
        : blogCases.map(item => (
            <Fragment key={item.id}>
              <VideoCard
                key={item.id}
                categoryName={item.categoryName}
                subcategoryName={item.subcategoryName}
                thumbnail={item.thumbnail}
                likesCount={item.likesCount}
                title={item.title}
                id={item.id}
              />
              {isMobile && <SparatorDiv style={{ width: '100%' }} />}
            </Fragment>
          ))}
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

  ${({ $isBlog }) =>
    $isBlog
      ? css`
          ${MEDIA_QUERY.mobile} {
            padding: 0;
          }
        `
      : css`
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 16px;

          ${MEDIA_QUERY.mobile} {
            display: flex;
            padding: 16px 24px 0;
            gap: 16px;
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
  margin-top: 24px;

  ${MEDIA_QUERY.mobile} {
    margin: 20px 24px 0;
  }
`

const SparatorDiv = styled.div`
  width: calc(100% - 48px);
  height: 1px;
  background-color: ${MAZE_COLOR.GREY100};
  margin: 0 auto;
`
export default BlogList
