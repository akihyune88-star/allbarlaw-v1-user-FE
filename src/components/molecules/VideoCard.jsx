//* react core
import React, { useState } from 'react'

//* external
import styled from 'styled-components'
import { useNavigate } from 'react-router-dom'

//* internal
import { CategoryTree, HighlightSearchText, Sympathy } from '../atoms'
import { MAZE_COLOR, MAZE_FONT, MEDIA_QUERY, ROUTES } from '../../constants'
import { useMediaQuery } from '../../hooks'

const VideoCard = ({
  categoryName,
  subcategoryName,
  thumbnail,
  likesCount,
  title,
  id,
  mustHighlight = false,
  searchValue = '',
}) => {
  const { isMobile } = useMediaQuery()
  const navigate = useNavigate()

  const clickCardHandler = e => {
    e.stopPropagation()
    navigate(`${ROUTES.CASE_VIDEO}/${id}`)
  }

  return (
    <ContainerDiv onClick={clickCardHandler}>
      <Image src={thumbnail} alt='thumbnail' />
      <LikeAndCategoryWrapperDiv>
        <Sympathy likesCount={likesCount} />
        <CategoryTree category={categoryName} specificCategory={subcategoryName} />
      </LikeAndCategoryWrapperDiv>
      <TitleP>
        {mustHighlight
          ? HighlightSearchText(searchValue, title, isMobile ? MAZE_FONT.CAPTION_LG_14B : MAZE_FONT.BODY_SM_16B)
          : title}
      </TitleP>
    </ContainerDiv>
  )
}

export default React.memo(VideoCard)

const ContainerDiv = styled.div`
  width: 100%;
  background-color: ${MAZE_COLOR.WHITE};
  display: flex;
  flex-direction: column;
  gap: 10px;
  cursor: pointer;
  box-sizing: border-box;
`

const Image = styled.img`
  width: 100%;
  object-fit: cover;
  border-radius: 12px;
  margin-bottom: 10px;
`

const LikeAndCategoryWrapperDiv = styled.div`
  display: flex;
  align-items: center;
  gap: 20px;

  ${MEDIA_QUERY.mobile} {
    gap: 12px;
  }
`

const TitleP = styled.p`
  ${MAZE_FONT.HEADING_SM_20B}
  height: 56px;
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;

  ${MEDIA_QUERY.mobile} {
    height: 40px;
    font-size: 14px;
  }
`
