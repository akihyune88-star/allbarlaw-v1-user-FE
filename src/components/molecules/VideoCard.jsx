//* react core
import React, { useState } from 'react'

//* external
import styled from 'styled-components'
import { useNavigate } from 'react-router-dom'

//* internal
import { CategoryTree, HighlightSearchText, Sympathy } from '../atoms'
import { MAZE_COLOR, MAZE_FONT, MEDIA_QUERY, ROUTES } from '../../constants'

const VideoCard = ({
  categoryName,
  subcategoryName,
  thumbnail,
  likesCount,
  isLiked,
  clickLikeFn,
  title,
  id,
  mustHighlight = false,
  searchValue = '',
  isPadding,
}) => {
  const navigate = useNavigate()

  const clickCardHandler = e => {
    e.stopPropagation()
    navigate(`${ROUTES.CASE_VIDEO}/${id}`)
  }
  return (
    <ContainerDiv onClick={clickCardHandler}>
      <Image src={thumbnail} alt='thumbnail' referrerPolicy='no-referrer' />
      <LikeAndCategoryWrapperDiv $isPadding={isPadding}>
        <Sympathy likesCount={likesCount} isLiked={isLiked} clickLikeFn={clickLikeFn} />
        <CategoryTree category={categoryName} specificCategory={subcategoryName} />
      </LikeAndCategoryWrapperDiv>
      <TitleP $isPadding={isPadding}>{mustHighlight ? HighlightSearchText(searchValue, title) : title}</TitleP>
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
  border-radius: 12px;
  overflow: hidden;
  padding-bottom: 24px;
`

const Image = styled.img`
  width: 100%;
  object-fit: cover;
  aspect-ratio: 16/9;
  margin-bottom: 10px;
`

const LikeAndCategoryWrapperDiv = styled.div`
  display: flex;
  align-items: center;
  gap: 20px;
  padding: ${({ $isPadding }) => ($isPadding ? '0 24px' : '0')};

  ${MEDIA_QUERY.mobile} {
    gap: 12px;
  }
`

const TitleP = styled.p`
  ${MAZE_FONT.HEADING_LG_24B}
  height: 70px;
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  padding: ${({ $isPadding }) => ($isPadding ? '0 24px' : '0')};

  ${MEDIA_QUERY.mobile} {
    height: 60px;
    font-size: 20px;
  }
`
