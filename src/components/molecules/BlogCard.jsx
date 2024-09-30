import React, { useEffect, useState } from 'react'
import styled from 'styled-components'
import { MAZE_COLOR, MAZE_FONT, MEDIA_QUERY, ROUTES } from '../../constants'
import { CategoryTree, HighlightSearchText, Sympathy } from '../atoms'
import { AiLoadingModal } from './Case'
import { modalOpen, setHistory } from '../../Helpers'
import { useMediaQuery, useParamValtio } from '../../hooks'
import { useLocation } from 'react-router-dom'

const BlogCard = ({
  lawfirmName = '',
  lawyerName = '',
  thumbnail,
  likesCount,
  isLiked,
  title,
  aiContent,
  id,
  mustHighlight = false,
  searchValue = '',
  originalContentLength,
  clickLikeFn,
  categoryName,
  subcategoryName,
}) => {
  const [popup, setPopup] = useState()
  const { isMobile } = useMediaQuery()
  const { pathname } = useLocation()
  const { categoryId: curCateogoryId, categoryName: curCategoryName } = useParamValtio()

  //* 메인 또는 검색 페이지와 리스트 페이지의 레이아웃이 다르기 때문에 이를 구분
  const isMain = pathname === ROUTES.MAIN || pathname.includes(ROUTES.SEARCH)
  const categoryIsAll = curCateogoryId === 0 && curCategoryName === '전체'

  const clickModalHandler = e => {
    e.stopPropagation()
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
    <ContainerDiv $isMain={isMain || categoryIsAll} onClick={clickModalHandler}>
      <InfoDiv>
        {(isMain || categoryIsAll) && (
          <CategoryTree
            category={categoryName}
            specificCategory={subcategoryName}
            style={{
              marginBottom: isMobile ? '6px' : '5px',
            }}
          />
        )}
        <LawFirmAndLawyerDiv>
          {lawyerName && `${lawyerName} 변호사`}
          {lawfirmName && `  [${lawfirmName}]`}
        </LawFirmAndLawyerDiv>
      </InfoDiv>
      <TitleDiv>{mustHighlight ? HighlightSearchText(searchValue, title) : title}</TitleDiv>
      <ContentDiv>{mustHighlight ? HighlightSearchText(searchValue, aiContent) : aiContent}</ContentDiv>
      <ImageContainerDiv>
        <Image referrerPolicy='no-referrer' src={thumbnail} alt='thumbnail' />
        <Sympathy
          likesCount={likesCount}
          isLiked={isLiked}
          clickLikeFn={clickLikeFn}
          style={{
            position: 'absolute',
            bottom: isMobile ? '8px' : '10px',
            left: '50%',
            transform: 'translateX(-50%)',
          }}
        />
      </ImageContainerDiv>
    </ContainerDiv>
  )
}

export default React.memo(BlogCard)

const ContainerDiv = styled.div`
  display: grid;
  width: 100%;
  grid-template-columns: auto 160px;
  align-items: center;
  gap: ${({ $isMain }) => ($isMain ? '10px' : '3px 10px')};

  padding: 24px 0;
  cursor: pointer;
  box-sizing: border-box;

  ${MEDIA_QUERY.mobile} {
    grid-template-columns: auto 100px;
    gap: 5px;
  }
`

const InfoDiv = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  grid-row: 1;
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 1;
  -webkit-box-orient: vertical;
  grid-column: 1/3;

  ${MEDIA_QUERY.mobile} {
    gap: 4px;
  }
`

const LawFirmAndLawyerDiv = styled.div`
  ${MAZE_FONT.BODY_LG_18B}
  color: ${MAZE_COLOR.MAIN_GREEN};

  ${MEDIA_QUERY.mobile} {
    font-size: 14px;
  }
`

const ImageContainerDiv = styled.div`
  position: relative;
  grid-column: 2/3;
  grid-row: 1/4;
  width: 160px;
  height: 160px;

  ${MEDIA_QUERY.mobile} {
    grid-row: 2/4;
    width: 100px;
    height: 100px;
  }
`

const Image = styled.img`
  width: 100%;
  height: 100%;
  border-radius: 12px;
`

const TitleDiv = styled.div`
  ${MAZE_FONT.BODY_LG_18B}
  line-height: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;

  ${MEDIA_QUERY.mobile} {
    ${MAZE_FONT.BODY_SM_16B}
  }
`

const ContentDiv = styled.div`
  ${MAZE_FONT.BODY_SM_16M};
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  margin-top: 10px;

  ${MEDIA_QUERY.mobile} {
    ${MAZE_FONT.CAPTION_SM_12M}
    -webkit-line-clamp: 2;
    margin-top: 0px;
  }
`
