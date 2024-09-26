import { css, styled } from 'styled-components'
import { useLocation } from 'react-router-dom'
import BlogCard from '../BlogCard'
import { MAZE_COLOR, MAZE_FONT, MEDIA_QUERY, ROUTES } from '../../../constants'
import {
  getAllBlogListApi,
  getAllBlogVideoApi,
  getBlogListApi,
  getBlogVideoApi,
  getRecommendedBlogApi,
  getRecommendedVideoApi,
} from '../../../api'
import { useMediaQuery, useParamValtio } from '../../../hooks'
import VideoCard from '../VideoCard'
import { Fragment } from 'react'
import { setBlogLikeHandler, setVideoLikeHandler } from '../../../Helpers'
import { VALTIO } from '../../../constants/valtio'

const BlogList = () => {
  const { pathname } = useLocation()
  const { blogCases, videoCases, totalCaseCount, subcategoryId, sort, categoryName } = useParamValtio()
  const { isMobile } = useMediaQuery()

  const isAllCategoryContent = categoryName === '전체'
  const isBlog = pathname === ROUTES.CASE_LIST
  const listLength = isBlog ? blogCases.length : videoCases.length
  const otherBlogCasesLength = totalCaseCount - listLength

  const clickOtherButtonHandler = () => {
    if (isBlog) {
      if (sort === 'recommended') {
        isAllCategoryContent ? getRecommendedBlogApi(0, true) : getRecommendedBlogApi(subcategoryId, true)
      } else {
        isAllCategoryContent ? getAllBlogListApi(sort, true) : getBlogListApi(subcategoryId, sort, true)
      }
    } else {
      if (sort === 'recommended') {
        isAllCategoryContent ? getRecommendedVideoApi(0, true) : getRecommendedVideoApi(subcategoryId, true)
      } else {
        isAllCategoryContent ? getAllBlogVideoApi(sort, true) : getBlogVideoApi(subcategoryId, sort, true)
      }
    }
  }

  const renderContent = () => {
    if (isBlog) {
      return blogCases.length ? (
        blogCases.map(item => (
          <Fragment key={item.id}>
            <BlogCard
              categoryName={item.categoryName}
              subcategoryName={item.subcategoryName}
              thumbnail={item.thumbnail}
              likesCount={item.likesCount}
              isLiked={item.isLiked}
              title={item.title}
              aiContent={item.aiContent}
              lawfirmName={item.lawfirmName}
              lawyerName={item.lawyerName}
              id={item.id}
              originalContentLength={item.originalContentLength}
              clickLikeFn={() => setBlogLikeHandler(item.id, VALTIO.CASE_LIST)}
            />
            <SparatorDiv />
          </Fragment>
        ))
      ) : (
        <NoCasesDiv>해당 분류에 등록된 사례가 없습니다.</NoCasesDiv>
      )
    } else {
      return videoCases.length ? (
        videoCases.map(item => (
          <div key={item.id} style={{ width: isMobile ? '100%' : 260 }}>
            <VideoCard
              categoryName={item.categoryName}
              subcategoryName={item.subcategoryName}
              thumbnail={item.thumbnail}
              likesCount={item.likesCount}
              isLiked={item.isLiked}
              title={item.title}
              id={item.id}
              clickLikeFn={() => setVideoLikeHandler(item.id, VALTIO.CASE_VIDEO)}
            />
            {isMobile && <SparatorDiv style={{ width: '100%' }} />}
          </div>
        ))
      ) : (
        <NoCasesDiv>해당 분류에 등록된 사례가 없습니다.</NoCasesDiv>
      )
    }
  }

  return (
    <ContainerDiv $isBlog={isBlog}>
      {renderContent()}
      {otherBlogCasesLength > 0 && (
        <ButtonWrapDiv>
          <OtherButton onClick={clickOtherButtonHandler}>
            {isBlog ? '블로그' : '동영상'} 더보기 ({listLength}/{totalCaseCount})
          </OtherButton>
          {!isMobile && <ButtonSparatorDiv />}
        </ButtonWrapDiv>
      )}
    </ContainerDiv>
  )
}

const ContainerDiv = styled.div`
  padding-top: 20px;
  padding-bottom: 24px;
  display: flex;
  flex-direction: column;

  ${({ $isBlog }) =>
    $isBlog
      ? css`
          ${MEDIA_QUERY.mobile} {
            padding: 0 24px;
          }
        `
      : css`
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 16px;
          margin: 24px 0;

          ${MEDIA_QUERY.mobile} {
            display: flex;
            padding: 0 24px 0;
            gap: 16px;
            margin: 20px 0;
          }
        `}
`

const NoCasesDiv = styled.div`
  ${MAZE_FONT.BODY_SM_16B};

  ${MEDIA_QUERY.mobile} {
    ${MAZE_FONT.CAPTION_LG_14B};
  }
`

const ButtonWrapDiv = styled.div`
  width: 100%;
  grid-column: 1/4;
  justify-self: center;
  margin-top: 24px;

  ${MEDIA_QUERY.mobile} {
    margin-top: 0px;
  }
`

const OtherButton = styled.button`
  ${MAZE_FONT.BODY_SM_16M};
  color: ${MAZE_COLOR.GREY500};
  background-color: ${MAZE_COLOR.GREY50};
  padding: 10px 50px;
  border-radius: 100px;
  z-index: 1;
  width: fit-content;
  position: relative;
  left: 50%;
  transform: translateX(-50%);

  ${MEDIA_QUERY.mobile} {
    width: 100%;
  }
`

const ButtonSparatorDiv = styled.div`
  height: 1px;
  background-color: ${MAZE_COLOR.GREY50};
  width: 100%;
  max-width: 1000px;
  position: relative;
  left: 0;
  right: 0;
  top: -20px;
`

const SparatorDiv = styled.div`
  width: 100%;
  height: 1px;
  background-color: ${MAZE_COLOR.GREY50};
  margin: 0 auto;

  ${MEDIA_QUERY.mobile} {
    width: calc(100% - 48px);
  }
`

export default BlogList
