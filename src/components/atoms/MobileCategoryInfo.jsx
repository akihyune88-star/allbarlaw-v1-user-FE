//* react core
import { useState } from 'react'

//* external
import styled from 'styled-components'

//* internal
import { Button } from '.'
import { MAZE_COLOR, MAZE_FONT } from '../../constants'

const MobileCategoryInfo = ({ onClick }) => {
  return (
    <ContainerDiv>
      <div style={{ ...MAZE_FONT.CAPTION_SM_12B, fontWeight: 700 }}>전체보기</div>
      <Button selected onClick={onClick} isMobile>
        분야 선택
      </Button>
    </ContainerDiv>
  )
}

export default MobileCategoryInfo

const ContainerDiv = styled.div`
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 24px;
  border-bottom: 1px solid ${MAZE_COLOR.GREY50};
`
