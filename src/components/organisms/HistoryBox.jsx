import React, { useRef, useState } from 'react'

//* external
import { useSnapshot } from 'valtio'
import { useNavigate } from 'react-router-dom'

//* internal
import { AllBarLawIcon } from '../../assets/icons'
import { styled } from 'styled-components'
import { MAZE_COLOR, MAZE_FONT, MEDIA_QUERY } from '../../constants'
import { VALTIO } from '../../constants/valtio'
import _ from 'lodash'
import { useMediaQuery } from '../../hooks'

const HistoryBox = () => {
  const [isClicked, setIsClicked] = useState(false)
  const ref = useRef()
  const { isMobile } = useMediaQuery()
  const { history } = useSnapshot(VALTIO.HISTORY)
  const navigate = useNavigate()

  const handleModalClick = e => {
    e.stopPropagation()
    setIsClicked(!isClicked)
  }

  const handleHistoryClick = (e, pathname) => {
    e.stopPropagation()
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
        {isClicked && (
          <HistoryContentDiv>
            <HistoryTitleP>최근 방문한 페이지</HistoryTitleP>
            {_.isEmpty(history) ? (
              <p>없음</p>
            ) : (
              history.map((item, idx) => {
                return (
                  <HistoryItemDiv key={idx} onClick={e => handleHistoryClick(e, item.pathname)}>
                    <p style={{ color: MAZE_COLOR.MAIN_GREEN }}>{item.type === 'blog' ? '블로그' : '영상'}</p>
                    <p>{item.title}</p>
                  </HistoryItemDiv>
                )
              })
            )}
          </HistoryContentDiv>
        )}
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
  border-radius: 50%;
  background-color: ${MAZE_COLOR.WHITE};
  display: flex;
  box-shadow: 0px 4px 6px 0px rgba(0, 0, 0, 0.3);
  width: fit-content;
  float: right;
`

const HistoryTitleP = styled.p`
  ${MAZE_FONT.BODY_LG_18B};
  padding-bottom: 10px;

  ${MEDIA_QUERY.mobile} {
    ${MAZE_FONT.CAPTION_LG_14B};
    padding-bottom: 5px;
  }
`

const HistoryContentDiv = styled.div`
  position: relative;
  top: -10px;
  background-color: ${MAZE_COLOR.WHITE};
  width: 300px;
  padding: 20px;
  border: 1px solid ${MAZE_COLOR.MAIN_GREEN};
  border-radius: 20px;

  ${MEDIA_QUERY.mobile} {
    top: -10px;
    padding: 16px;
    width: 200px;
  }
`

const HistoryItemDiv = styled.div`
  ${MAZE_FONT.HEADING_SM_20M};
  display: flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
  padding: 3px 0;

  text-overflow: ellipsis;
  white-space: nowrap;
  overflow: hidden;
  word-break: break-all;

  ${MEDIA_QUERY.mobile} {
    ${MAZE_FONT.CAPTION_SM_12M};
    gap: 5px;
  }
`

export default HistoryBox
