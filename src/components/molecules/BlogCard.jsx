//* react core
import React, { useState } from 'react'

//* external
import styled from 'styled-components'
import { useNavigate } from 'react-router-dom'

//* internal
import _ from 'lodash'
import LikeBox from '../atoms/LikeBox'
import { BREAK_POINT, MAZE_FONT, ROUTES } from '../../constants'
import { CategoryTree, HighlightSearchText } from '../atoms'
import { useMediaQuery } from '../../hooks'

const BlogCard = ({
  categoryName,
  subcategoryName,
  thumbnail,
  isLiked,
  likesCount,
  title,
  aiContent,
  id,
  mustHighlight = false,
  searchValue = '',
  likeSubmitHandler,
}) => {
  const [currentSearchValue, setCurrentSearchValue] = useState(searchValue)

  const navigate = useNavigate()
  const { isMobile } = useMediaQuery()

  const clickCardHandler = e => {
    e.stopPropagation()
    navigate(`${ROUTES.CASE_LIST}/${id}`)
  }

  return (
    <ContainerDiv onClick={clickCardHandler}>
      <LikeAndCategoryWrapperDiv>
        <LikeBox isLiked={isLiked} likesCount={likesCount} id={id} likeSubmitHandler={likeSubmitHandler} />
        <CategoryTree category={categoryName} specificCategory={subcategoryName} />
      </LikeAndCategoryWrapperDiv>
      <BlogWrapperDiv>
        <ContentWrapperDiv>
          <TitleDiv>
            {mustHighlight
              ? HighlightSearchText(
                  currentSearchValue,
                  title,
                  isMobile ? MAZE_FONT.CAPTION_LG_14B : MAZE_FONT.BODY_SM_16B
                )
              : title}
          </TitleDiv>
          <ContentDiv>
            {mustHighlight ? HighlightSearchText(currentSearchValue, aiContent, MAZE_FONT.CAPTION_SM_12M) : aiContent}
          </ContentDiv>
        </ContentWrapperDiv>
        <img src={thumbnail} alt='thumbnail' />
      </BlogWrapperDiv>
    </ContainerDiv>
  )
}

export default React.memo(BlogCard)

const ContainerDiv = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  padding: 24px;
  gap: 12px;
  border-radius: 16px;
  box-shadow:
    0px 0px 4px rgba(0, 0, 0, 0.1),
    0px 4px 6px rgba(0, 0, 0, 0.12);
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
  ${MAZE_FONT.BODY_SM_16B}
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;

  @media (max-width: ${BREAK_POINT.MOBILE}px) {
    ${MAZE_FONT.CAPTION_LG_14B}
    line-height: 19.6px;
  }
`

const ContentDiv = styled.div`
  ${MAZE_FONT.CAPTION_SM_12M};
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
`
