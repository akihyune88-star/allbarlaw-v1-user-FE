//* external
import { css, styled } from 'styled-components'
import { useLocation } from 'react-router-dom'

//* internal
import { useMediaQuery, useParamValtio } from '../../../hooks'
import { MAZE_COLOR, MAZE_FONT, MEDIA_QUERY, ROUTES } from '../../../constants'
import BlogCard from '../BlogCard'
import VideoCard from '../VideoCard'
import { setBlogLikeHandler, setVideoLikeHandler } from '../../../Helpers'
import { Fragment } from 'react'
import { VALTIO } from '../../../constants/valtio'

const Top3List = () => {
  const { pathname } = useLocation()
  const { isMobile } = useMediaQuery()
  const { pickCases } = useParamValtio()
  const isBlog = pathname === ROUTES.CASE_LIST

  return (
    <ContainerDiv $isBlog={isBlog}>
      <TitleP>올바로 엄선 사례</TitleP>
      <InnerContainerDiv $isBlog={isBlog}>
        {isBlog
          ? pickCases.map((item, idx) => (
              <Fragment key={item.id}>
                <BlogCard
                  categoryName={item.categoryName}
                  subcategoryName={item.subcategoryName}
                  thumbnail={item.thumbnail}
                  likesCount={item.likesCount}
                  isLiked={item.isLiked}
                  title={item.title}
                  aiContent={item.aiContent}
                  id={item.id}
                  originalContentLength={item.originalContentLength}
                  clickLikeFn={() => setBlogLikeHandler(item.id, VALTIO.CASE_LIST)}
                />
                {idx !== pickCases.length - 1 && <SparatorDiv />}
              </Fragment>
            ))
          : pickCases.map((item, idx) => (
              <div
                key={item.id}
                style={{ paddingBottom: idx !== pickCases.length - 1 ? 24 : 0, width: isMobile ? '100%' : 260 }}
              >
                <VideoCard
                  categoryName={item.categoryName}
                  subcategoryName={item.subcategoryName}
                  thumbnail={item.thumbnail}
                  isLiked={item.isLiked}
                  likesCount={item.likesCount}
                  title={item.title}
                  id={item.id}
                  clickLikeFn={() => setVideoLikeHandler(item.id, VALTIO.CASE_VIDEO)}
                />
                {isMobile && idx !== pickCases.length - 1 && <SparatorDiv />}
              </div>
            ))}
      </InnerContainerDiv>
    </ContainerDiv>
  )
}

const ContainerDiv = styled.div`
  border-top: 1px solid ${MAZE_COLOR.BLACK};
  border-bottom: 1px solid ${MAZE_COLOR.BLACK};

  ${MEDIA_QUERY.mobile} {
    margin: 12px 24px 0;
  }
`
const TitleP = styled.p`
  ${MAZE_FONT.BODY_LG_18B};
  padding: 24px 0;
  border-bottom: 1px solid ${MAZE_COLOR.GREY100};

  ${MEDIA_QUERY.mobile} {
    ${MAZE_FONT.BODY_SM_16B};
    padding: 16px 0;
  }
`

const InnerContainerDiv = styled.div`
  ${({ $isBlog }) =>
    $isBlog
      ? css`
          display: flex;
          flex-direction: column;
        `
      : css`
          display: grid;
          grid-template-columns: 1fr 1fr 1fr;
          gap: 16px;
          padding-top: 24px;
        `}

  ${MEDIA_QUERY.mobile} {
    display: flex;
    flex-direction: column;
    gap: 0px;
  }
`

const SparatorDiv = styled.div`
  width: calc(100% - 48px);
  height: 1px;
  background-color: ${MAZE_COLOR.GREY100};
  margin: 0 auto;

  ${MEDIA_QUERY.mobile} {
    width: 100%;
  }
`

export default Top3List
