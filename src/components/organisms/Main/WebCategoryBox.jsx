//* react core
import { useEffect, useRef, useState } from 'react'

//* external
import styled from 'styled-components'

//* internal
import { MAZE_COLOR, MAZE_FONT } from '../../../constants'
import { SubCategory, WebCategoryGrid } from '../../molecules'
import { InfoTextBox } from '../../atoms'
import { VALTIO } from '../../../constants/valtio'
import { useMediaQuery } from '../../../hooks'

const WebCategoryBox = ({ onBoxHeightChange }) => {
  const boxRef = useRef(null)
  const { isMobile } = useMediaQuery()

  useEffect(() => {
    const resizeObserver = new ResizeObserver(entries => {
      for (let entry of entries) {
        const { height } = entry.contentRect
        onBoxHeightChange(height)
      }
    })

    if (boxRef.current) {
      resizeObserver.observe(boxRef.current)
    }

    return () => {
      resizeObserver.disconnect()
    }
  }, [onBoxHeightChange])

  return (
    <ContainerDiv ref={boxRef}>
      <CategoryTitleDiv>
        <p style={{ ...(isMobile ? MAZE_FONT.CAPTION_SM_12M : MAZE_FONT.BODY_SM_16M), marginBottom: 8 }}>
          All in Allbarlaw
        </p>
        <p style={isMobile ? MAZE_FONT.BODY_SM_16B : MAZE_FONT.HEADING_LG_24B}>어떤 사례를 찾으시나요?</p>
      </CategoryTitleDiv>
      <WebCategoryGrid />
    </ContainerDiv>
  )
}

export default WebCategoryBox

const ContainerDiv = styled.div`
  width: 1000px;
  background-color: ${MAZE_COLOR.WHITE};
  position: absolute;
  top: 300px;
  left: 50%;
  transform: translate(-50%, 0%);
  padding: 40px 80px 60px 80px;
  border-radius: 32px;
  box-shadow:
    0px 0px 4px rgba(0, 0, 0, 0.1),
    0px 4px 6px rgba(0, 0, 0, 0.12);
`

const CategoryTitleDiv = styled.div`
  margin-bottom: 40px;
  text-align: center;
`
