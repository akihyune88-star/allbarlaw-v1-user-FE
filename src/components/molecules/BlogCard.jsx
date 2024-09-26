import React, { useEffect, useState } from 'react'
import styled from 'styled-components'
import { MAZE_COLOR, MAZE_FONT, MEDIA_QUERY } from '../../constants'
import { HighlightSearchText, Sympathy } from '../atoms'
import { AiLoadingModal } from './Case'
import { modalOpen, setHistory } from '../../Helpers'
import { useMediaQuery } from '../../hooks'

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
}) => {
  const [popup, setPopup] = useState()
  const { isMobile } = useMediaQuery()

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
    <ContainerDiv onClick={clickModalHandler}>
      <InfoDiv>
        {lawyerName && `${lawyerName} 변호사`}
        {lawfirmName && `  [${lawfirmName}]`}
      </InfoDiv>
      <TitleDiv>{mustHighlight ? HighlightSearchText(searchValue, title) : title}</TitleDiv>
      <ContentDiv $isFirstColumn={!lawyerName && !lawfirmName}>
        {mustHighlight ? HighlightSearchText(searchValue, aiContent) : aiContent}
      </ContentDiv>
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
  gap: 12px;
  padding: 24px 0;
  cursor: pointer;
  box-sizing: border-box;

  ${MEDIA_QUERY.mobile} {
    grid-template-columns: auto 100px;
  }
`

const InfoDiv = styled.div`
  ${MAZE_FONT.BODY_LG_18B}
  display: flex;
  align-items: center;
  gap: 8px;
  grid-column: 1/2;
  grid-row: 1;
  color: ${MAZE_COLOR.MAIN_GREEN};
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 1;
  -webkit-box-orient: vertical;

  @media (max-width: 720px) {
    height: 20px;
    font-size: 14px;
    gap: 4px;
    grid-column: 1/3;
    grid-row: 1;
  }
`

const ImageContainerDiv = styled.div`
  position: relative;
  grid-column: 2/3;
  grid-row: 1/4;
  width: 100%;
  height: 100%;
  max-height: 160px;

  ${MEDIA_QUERY.mobile} {
    grid-row: 2/4;
    max-height: 100px;
  }
`

const Image = styled.img`
  width: 100%;
  height: 100%;
  border-radius: 12px;
`

const TitleDiv = styled.div`
  ${MAZE_FONT.BODY_LG_18B}
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  grid-row: 2/3 ${MEDIA_QUERY.mobile} {
    ${MAZE_FONT.BODY_SM_16B}
  }
`

const ContentDiv = styled.div`
  ${MAZE_FONT.BODY_SM_16M};
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: ${({ $isFirstColumn }) => ($isFirstColumn ? 5 : 3)};
  -webkit-box-orient: vertical;
  grid-row: 3/4;

  ${MEDIA_QUERY.mobile} {
    ${MAZE_FONT.CAPTION_SM_12M}
    -webkit-line-clamp: 2;
  }
`
