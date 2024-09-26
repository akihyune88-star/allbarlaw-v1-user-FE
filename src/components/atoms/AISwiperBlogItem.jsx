//* react core
import { useEffect, useState } from 'react'

//* external
import styled from 'styled-components'

//* internal
import { BREAK_POINT, MAZE_COLOR, MAZE_FONT, MEDIA_QUERY } from '../../constants'
import { modalOpen, setHistory } from '../../Helpers'
import { AiLoadingModal } from '../molecules/Case'
import { logoKoGreen } from '../../assets/images'
import { useMediaQuery } from '../../hooks'

const AISwiperBlogItem = ({ thumbnail, title, aiContent, id, originalContentLength }) => {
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
      <ContentWrapperDiv>
        <Image src={thumbnail ?? logoKoGreen} alt='thumbnail' referrerPolicy='no-referrer' />
        {isMobile && <TitleP>{title}</TitleP>}
      </ContentWrapperDiv>
      <ContentWrapperDiv>
        {!isMobile && <TitleP>{title}</TitleP>}
        <ContentDiv>{aiContent}</ContentDiv>
      </ContentWrapperDiv>
    </ContainerDiv>
  )
}

export default AISwiperBlogItem

const ContainerDiv = styled.div`
  max-width: 500px;
  min-width: 466px;
  min-height: 144px;
  box-sizing: border-box;
  background-color: ${MAZE_COLOR.WHITE};
  padding: 25px;
  border-radius: 32px;
  display: flex;
  align-items: center;
  gap: 15px;
  cursor: pointer;

  @media (max-width: ${BREAK_POINT.MOBILE}px) {
    flex-direction: column;
    min-width: 272px;
    min-height: 147px;
    padding: 18px;
    border-radius: 18px;
    gap: 10px;
  }
`

const Image = styled.img`
  width: 94px;
  height: 94px;
  border-radius: 12px;
  object-fit: contain;

  ${MEDIA_QUERY.mobile} {
    width: 50px;
    height: 50px;
  }
`

const ContentWrapperDiv = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;

  ${MEDIA_QUERY.mobile} {
    flex-direction: row;
    align-items: center;
  }
`

const TitleP = styled.p`
  ${MAZE_FONT.BODY_LG_18B}
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 1;
  -webkit-box-orient: vertical;

  @media (max-width: ${BREAK_POINT.MOBILE}px) {
    ${MAZE_FONT.CAPTION_LG_14B}
    -webkit-line-clamp: 2;
  }
`

const ContentDiv = styled.div`
  ${MAZE_FONT.CAPTION_LG_14R};
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;

  @media (max-width: ${BREAK_POINT.MOBILE}px) {
    ${MAZE_FONT.CAPTION_SM_12M}
  }
`
