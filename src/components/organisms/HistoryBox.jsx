import React, { useState } from 'react'

//* external
import { useSnapshot } from 'valtio'
import { useNavigate } from 'react-router-dom'
import _ from 'lodash'

//* internal
import { AllBarLawIcon } from '../../assets/icons'
import { css, keyframes, styled } from 'styled-components'
import { MAZE_COLOR, MAZE_FONT, MEDIA_QUERY } from '../../constants'
import { VALTIO } from '../../constants/valtio'
import { useMediaQuery } from '../../hooks'

const HistoryBox = () => {
  const [isClicked, setIsClicked] = useState(false)
  const { isMobile } = useMediaQuery()
  const { history } = useSnapshot(VALTIO.HISTORY)
  const navigate = useNavigate()

  const handleModalClick = e => {
    // e.stopPropagation()
    setIsClicked(!isClicked)
  }

  const handleHistoryClick = (e, pathname) => {
    // e.stopPropagation()
    navigate(pathname)
    handleModalClick()
  }

  const handleOutsideClick = () => {
    setIsClicked(false)
  }

  return (
    <>
      <BackgroundDiv onClick={handleOutsideClick} $isClicked={isClicked} />
      <ModalContentDiv>
        <HistoryContentDiv $isClicked={isClicked}>
          <HistoryTitleP>최근 방문한 페이지</HistoryTitleP>
          {_.isEmpty(history) ? (
            <p>없음</p>
          ) : (
            history.map((item, idx) => {
              return (
                <HistoryItemDiv key={idx} onClick={e => handleHistoryClick(e, item.pathname)}>
                  <span style={{ color: MAZE_COLOR.MAIN_GREEN, width: 60 }}>
                    {item.type === 'blog' ? '블로그' : '영상'}
                  </span>
                  <CaseTitleP>{item.title}</CaseTitleP>
                </HistoryItemDiv>
              )
            })
          )}
        </HistoryContentDiv>
        <IconWrapDiv>
          <AllBarLawIcon
            onClick={handleModalClick}
            color={MAZE_COLOR.MAIN_GREEN}
            style={{ width: isMobile ? 40 : 60, height: isMobile ? 40 : 60, cursor: 'pointer' }}
          />
        </IconWrapDiv>
      </ModalContentDiv>
    </>
  )
}

const BackgroundDiv = styled.div`
  position: fixed;
  width: 100vw;
  height: 100vh;
  left: 0;
  top: 0;
  z-index: 50;

  display: ${({ $isClicked }) => ($isClicked ? 'block' : 'none')};
`

const ModalContentDiv = styled.div`
  position: fixed;
  bottom: 50px;
  right: 50px;
  z-index: 50;

  ${MEDIA_QUERY.mobile} {
    bottom: 30px;
    right: 20px;
  }
`
const IconWrapDiv = styled.div`
  position: relative;
  border-radius: 50%;
  background-color: ${MAZE_COLOR.WHITE};
  display: flex;
  box-shadow: 0px 4px 6px 0px rgba(0, 0, 0, 0.3);
  width: fit-content;
  float: right;
  z-index: 60;
`

const HistoryTitleP = styled.p`
  ${MAZE_FONT.HEADING_LG_24B};
  padding-bottom: 10px;

  ${MEDIA_QUERY.mobile} {
    ${MAZE_FONT.HEADING_SM_20B};
    padding-bottom: 5px;
  }
`

const bottomToTop = keyframes`
  0% {
    top: 20px;
    opacity: 0;
  }
  100% {
    top: -30px;
    opacity: 1;
  }
`

const TopToBottom = keyframes`
  0% {
    top: -30px;
    opacity: 1;
  }
  100% {
    top: 20px;
    opacity: 0;
  }
`

const HistoryContentDiv = styled.div`
  position: relative;
  top: -30px;
  background-color: ${MAZE_COLOR.WHITE};
  /* width: 300px; */
  padding: 30px;
  border: 1px solid ${MAZE_COLOR.MAIN_GREEN};
  border-radius: 20px;
  z-index: 50;
  box-shadow:
    0px 0px 4px 0px rgba(0, 0, 0, 0.1),
    0px 4px 6px 0px rgba(0, 0, 0, 0.12);
  transition: visibility 0.5s ease-out;
  ${({ $isClicked }) =>
    $isClicked
      ? css`
          animation: ${bottomToTop} 0.5s ease-in-out;
          /* visibility: visible; */
          display: block;
        `
      : css`
          animation: ${TopToBottom} 0.5s ease-in-out;
          /* visibility: hidden; */
          display: none;
        `}

  ${MEDIA_QUERY.mobile} {
    top: -30px;
    padding: 20px;
  }
`

const HistoryItemDiv = styled.div`
  ${MAZE_FONT.HEADING_SM_20M};
  display: flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
  padding: 10px 0;
  vertical-align: top;

  ${MEDIA_QUERY.mobile} {
    ${MAZE_FONT.BODY_SM_16M};
    gap: 5px;
  }
`

const CaseTitleP = styled.p`
  max-width: 180px;
`

export default HistoryBox
