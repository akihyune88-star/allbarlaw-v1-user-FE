//* react core
import React, { useEffect, useState } from 'react'

//* external
import styled from 'styled-components'

//* internal
import _ from 'lodash'
import { BREAK_POINT, MAZE_FONT, MEDIA_QUERY } from '../../constants'
import { CategoryTree, HighlightSearchText, Sympathy } from '../atoms'
import { AiLoadingModal } from './Case'
import { modalOpen, setHistory } from '../../Helpers'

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

    const { history } = e.data

    if (history) {
      const { type, pathname, title } = history
      setHistory(type, pathname, title)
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
    <ContainerDiv onClick={clickModalHandler}>
      <LikeAndCategoryWrapperDiv>
        <Sympathy likesCount={likesCount} />
        <CategoryTree category={categoryName} specificCategory={subcategoryName} />
      </LikeAndCategoryWrapperDiv>
      <TitleDiv>{mustHighlight ? HighlightSearchText(searchValue, title) : title}</TitleDiv>
      <ContentDiv>{mustHighlight ? HighlightSearchText(searchValue, aiContent) : aiContent}</ContentDiv>
      <Image src={thumbnail} alt='thumbnail' />
    </ContainerDiv>
  )
}

export default React.memo(BlogCard)

const ContainerDiv = styled.div`
  display: grid;
  grid-template-columns: auto 140px;
  grid-template-rows: auto 1fr auto;
  gap: 12px;
  padding: 24px 0;
  cursor: pointer;
  box-sizing: border-box;

  ${MEDIA_QUERY.mobile} {
    grid-template-columns: auto 80px;
  }
`

const LikeAndCategoryWrapperDiv = styled.div`
  display: flex;
  align-items: center;
  gap: 20px;

  @media (max-width: 720px) {
    width: calc(100vw - 140px);
  }
`

const Image = styled.img`
  width: 100%;
  height: 100%;
  border-radius: 12px;
  grid-column: 2/3;
  grid-row: 1/4;

  ${MEDIA_QUERY.mobile} {
    grid-row: 2/4;
  }
`

const TitleDiv = styled.div`
  ${MAZE_FONT.HEADING_SM_20B}
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  grid-row: 2/3;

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
  grid-row: 3/4;

  ${MEDIA_QUERY.mobile} {
    ${MAZE_FONT.CAPTION_SM_12M}
  }
`
