//* react core
import { useEffect, useState } from 'react'

//* external
import styled from 'styled-components'

//* internal
import { BREAK_POINT, MAZE_COLOR, MAZE_FONT, MEDIA_QUERY } from '../../../constants'
import { modalOpen, setHistory } from '../../../Helpers'
import { AiLoadingModal } from '../../molecules/Case'
import Sympathy from '../Sympathy'

const SwiperBlogItem = ({
  categoryName,
  thumbnail,
  likesCount,
  isLiked,
  title,
  aiContent,
  id,
  originalContentLength,
  clickLikeFn,
}) => {
  const [count, setCount] = useState(likesCount)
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
      <CategoryP>{categoryName}</CategoryP>
      <Image src={thumbnail} alt='thumbnail' referrerPolicy='no-referrer' />
      <TitleWrapperDiv>
        <TitleP>{title}</TitleP>
      </TitleWrapperDiv>
      <ContentWrapperDiv>
        <Sympathy clickLikeFn={clickLikeFn} isLiked={isLiked} likesCount={likesCount} />
        <ContentDiv>{aiContent}</ContentDiv>
      </ContentWrapperDiv>
    </ContainerDiv>
  )
}

export default SwiperBlogItem

const ContainerDiv = styled.div`
  max-width: 320px;
  min-width: 250px;
  background-color: ${MAZE_COLOR.WHITE};
  padding: 40px 32px;
  border-radius: 32px;
  box-shadow:
    0px 0px 4px rgba(0, 0, 0, 0.1),
    0px 4px 6px rgba(0, 0, 0, 0.12);
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 24px;
  cursor: pointer;

  @media (max-width: ${BREAK_POINT.MOBILE}px) {
    padding: 24px;
    border-radius: 16px;
    gap: 20px;
  }
`

const CategoryP = styled.p`
  ${MAZE_FONT.HEADING_SM_20B}
  width: 100%;
  text-align: center;
  padding: 10px 0px;
  border-top: 1px solid ${MAZE_COLOR.MAIN_GREEN};
  border-bottom: 1px solid ${MAZE_COLOR.MAIN_GREEN};

  @media (max-width: ${BREAK_POINT.MOBILE}px) {
    ${MAZE_FONT.CAPTION_SM_12B}
    padding: 8px 0px;
  }
`

const Image = styled.img`
  width: 140px;
  height: 140px;
  border-radius: 50%;

  ${MEDIA_QUERY.mobile} {
    width: 100px;
    height: 100px;
  }
`

const ContentWrapperDiv = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
`

const TitleWrapperDiv = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  height: 68px;

  ${MEDIA_QUERY.mobile} {
    height: 45px;
  }
`

const TitleP = styled.p`
  ${MAZE_FONT.HEADING_LG_24B}
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;

  @media (max-width: ${BREAK_POINT.MOBILE}px) {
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

  @media (max-width: ${BREAK_POINT.MOBILE}px) {
    ${MAZE_FONT.CAPTION_SM_12M}
  }
`

const SympathyDiv = styled.div`
  ${MAZE_FONT.BODY_LG_18B};
  color: ${MAZE_COLOR.MAIN_GREEN};
  display: flex;
  gap: 8px;

  ${MEDIA_QUERY.mobile} {
    font-size: 14px;
  }
`
