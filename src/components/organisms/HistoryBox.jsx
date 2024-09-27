// * react core
import React, { useRef, useState, useEffect } from 'react'
import _ from 'lodash'
import { useSnapshot } from 'valtio'
import { useLocation, useNavigate } from 'react-router-dom'
import styled, { css, keyframes } from 'styled-components'
import { MAZE_COLOR, MAZE_FONT, MEDIA_QUERY, ROUTES } from '../../constants'
import { useMediaQuery } from '../../hooks'
import { CloseIcon } from '../../assets/icons'
import { VALTIO } from '../../constants/valtio'

const HistoryBox = ({ footerRef }) => {
  const [isClicked, setIsClicked] = useState(false)
  const [footerHeight, setFooterHeight] = useState(0)
  const { history } = useSnapshot(VALTIO.HISTORY)

  const { isMobile } = useMediaQuery()
  const { pathname } = useLocation()

  const isBlog = pathname.includes(ROUTES.CASE_DETAIL)
  const navigate = useNavigate()

  useEffect(() => {
    if (footerRef.current) {
      setFooterHeight(footerRef.current.offsetHeight)
    }
  }, [footerRef])

  const handleModalClick = () => {
    setIsClicked(!isClicked)
  }

  const handleHistoryClick = (e, pathname) => {
    navigate(pathname)
    handleModalClick()
  }

  const handleOutsideClick = () => {
    setIsClicked(false)
  }

  const handleDeleteClick = (e, path) => {
    e.stopPropagation()
    const newHistory = history.filter(item => item.pathname !== path)
    VALTIO.HISTORY.history = newHistory
    localStorage.setItem('history', JSON.stringify(newHistory))
  }

  return (
    <>
      <BackgroundDiv onClick={handleOutsideClick} $isClicked={isClicked} />
      <ModalContentDiv $footerHeight={footerHeight} $isMobileAndBlog={isMobile && isBlog}>
        <HistoryContentDiv $isClicked={isClicked}>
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
                  <CaseDeleteButton onClick={e => handleDeleteClick(e, item.pathname)}>
                    <CloseIcon width={25} />
                  </CaseDeleteButton>
                </HistoryItemDiv>
              )
            })
          )}
        </HistoryContentDiv>
        <ModalButtonDiv onClick={handleModalClick}>최근 확인한 페이지</ModalButtonDiv>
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
  position: absolute;
  bottom: ${({ $footerHeight }) => `${$footerHeight + 30}px`};
  right: 50px;
  z-index: 50;

  ${MEDIA_QUERY.mobile} {
    bottom: ${({ $footerHeight, $isMobileAndBlog }) =>
      $isMobileAndBlog ? `${$footerHeight + 80}px` : `${$footerHeight + 30}px`};
    right: 11px;
  }
`

const ModalButtonDiv = styled.div`
  ${MAZE_FONT.BODY_SM_16B};
  position: relative;
  border-radius: 100px;
  background-color: ${MAZE_COLOR.MAIN_GREEN};
  color: ${MAZE_COLOR.WHITE};
  display: flex;
  box-shadow: 0px 4px 6px 0px rgba(0, 0, 0, 0.3);
  width: fit-content;
  float: right;
  z-index: 60;
  cursor: pointer;
  padding: 10px 20px;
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
  padding: 15px 30px;
  border: 1px solid ${MAZE_COLOR.MAIN_GREEN};
  border-radius: 20px;
  z-index: 50;
  box-shadow: 0px 0px 4px 0px rgba(0, 0, 0, 0.1), 0px 4px 6px 0px rgba(0, 0, 0, 0.12);
  transition: visibility 0.5s ease-out;
  ${({ $isClicked }) =>
    $isClicked
      ? css`
          animation: ${bottomToTop} 0.5s ease-in-out;
          display: block;
        `
      : css`
          animation: ${TopToBottom} 0.5s ease-in-out;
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
  width: 200px;
`

const CaseDeleteButton = styled.button`
  cursor: pointer;
`

export default HistoryBox
