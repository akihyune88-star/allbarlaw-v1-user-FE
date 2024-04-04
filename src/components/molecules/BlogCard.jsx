//* react core
import React, { useEffect, useState } from 'react'

//* external
import styled from 'styled-components'

//* internal
import _ from 'lodash'
import { BREAK_POINT, MAZE_COLOR, MAZE_FONT, MEDIA_QUERY, ROUTES } from '../../constants'
import { CategoryTree, HighlightSearchText, Sympathy } from '../atoms'
import { useMediaQuery } from '../../hooks'
import { AiLoadingModal } from './Case'
import { VALTIO } from '../../constants/valtio'
import { modalOpen } from '../../Helpers'

const BlogCard = ({
  categoryName,
  subcategoryName,
  thumbnail,
  likesCount,
  title,
  aiContent,
  id,
  mustHighlight = false,
  searchValue = '',
  originalContentLength,
}) => {
  const [popup, setPopup] = useState()

  const { isMobile } = useMediaQuery()

  const clickModalHandler = () => {
    modalOpen(AiLoadingModal, {
      aiContent,
      originalContentLength,
      id,
      setPopup,
    })
  }

  const getDataFromDetail = e => {
    if (e.origin !== window.location.origin) return

    const { result } = e.data
    if (result) {
      const { blogId, isLiked } = result

      VALTIO.CASE_LIST.pickCases?.map(pickCase => {
        if (pickCase.id === blogId) {
          pickCase.likesCount = isLiked ? pickCase.likesCount + 1 : pickCase.likesCount - 1
        }
        return pickCase
      })

      VALTIO.CASE_LIST.blogCases?.map(blogCase => {
        if (blogCase.id === blogId) {
          blogCase.likesCount = isLiked ? blogCase.likesCount + 1 : blogCase.likesCount - 1
        }
        return blogCase
      })
    }
  }

  useEffect(() => {
    if (!popup) return
    window.addEventListener('message', getDataFromDetail, false)

    return () => {
      window.removeEventListener('message', getDataFromDetail)
    }
  }, [popup])

  return (
    <>
      <ContainerDiv onClick={clickModalHandler}>
        <LikeAndCategoryWrapperDiv>
          <Sympathy likesCount={likesCount} />
          <CategoryTree category={categoryName} specificCategory={subcategoryName} />
        </LikeAndCategoryWrapperDiv>
        <BlogWrapperDiv>
          <ContentWrapperDiv>
            <TitleDiv>
              {mustHighlight
                ? HighlightSearchText(searchValue, title, isMobile ? MAZE_FONT.CAPTION_LG_14B : MAZE_FONT.BODY_SM_16B)
                : title}
            </TitleDiv>
            <ContentDiv>
              {mustHighlight ? HighlightSearchText(searchValue, aiContent, MAZE_FONT.CAPTION_SM_12M) : aiContent}
            </ContentDiv>
          </ContentWrapperDiv>
          <img src={thumbnail} alt='thumbnail' />
        </BlogWrapperDiv>
      </ContainerDiv>
    </>
  )
}

export default React.memo(BlogCard)

const ContainerDiv = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  padding: 24px;
  gap: 13.5px;
  cursor: pointer;
`

const LikeAndCategoryWrapperDiv = styled.div`
  display: flex;
  align-items: center;
  gap: 20px;
`

const BlogWrapperDiv = styled.div`
  width: 100%;
  display: flex;
  align-items: center;
  gap: 12px;

  img {
    width: 80px;
    height: 80px;
    border-radius: 12px;
  }
`

const ContentWrapperDiv = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  flex: 1;
  width: 70%;
`

const TitleDiv = styled.div`
  ${MAZE_FONT.HEADING_SM_20B}
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;

  @media (max-width: ${BREAK_POINT.MOBILE}px) {
    ${MAZE_FONT.BODY_SM_16B}
    line-height: 19.6px;
  }
`

const ContentDiv = styled.div`
  ${MAZE_FONT.BODY_SM_16M};
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;

  ${MEDIA_QUERY.mobile} {
    ${MAZE_FONT.CAPTION_SM_12M}
  }
`
