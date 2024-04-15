import React, { useState } from 'react'

//* external
import { useSnapshot } from 'valtio'
import { useNavigate } from 'react-router-dom'

//* internal
import { AllBarLawIcon } from '../../assets/icons'
import { styled } from 'styled-components'
import { MAZE_COLOR, MAZE_FONT } from '../../constants'
import { VALTIO } from '../../constants/valtio'
import _ from 'lodash'

const HistoryBox = () => {
  const [isClicked, setIsClicked] = useState(false)
  const { history } = useSnapshot(VALTIO.HISTORY)
  const navigate = useNavigate()

  const handleModalClick = () => {
    setIsClicked(!isClicked)
  }

  const handleHistoryClick = pathname => {
    navigate(pathname)
    handleModalClick()
  }

  const handleFocusOut = () => {
    setIsClicked(false)
  }

  return (
    <ContainerDiv>
      {isClicked && (
        <HistoryContentDiv>
          <p style={{ ...MAZE_FONT.BODY_LG_18B, padding: '0 5px 10px' }}>최근 방문한 페이지</p>
          {_.isEmpty(history) ? (
            <p>없음</p>
          ) : (
            history.map((item, idx) => {
              return (
                <HistoryItemDiv key={idx} onClick={() => handleHistoryClick(item.pathname)}>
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
          style={{ width: 60, height: 60, cursor: 'pointer' }}
        />
      </IconWrapDiv>
    </ContainerDiv>
  )
}

const ContainerDiv = styled.div`
  position: fixed;
  bottom: 50px;
  right: 50px;
  z-index: 100;
`

const IconWrapDiv = styled.div`
  border-radius: 50%;
  background-color: ${MAZE_COLOR.WHITE};
  display: flex;
  box-shadow: 0px 4px 6px 0px rgba(0, 0, 0, 0.3);
  width: fit-content;
  float: right;
`

const HistoryContentDiv = styled.div`
  position: relative;
  top: -10px;
  background-color: ${MAZE_COLOR.WHITE};
  width: 300px;
  padding: 20px;
  border: 1px solid ${MAZE_COLOR.MAIN_GREEN};
  border-radius: 20px;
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
`

export default HistoryBox
