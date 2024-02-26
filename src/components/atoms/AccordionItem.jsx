//* react core
import { useState } from 'react'

//* external
import styled from 'styled-components'

//* internal
import { MAZE_COLOR, MAZE_FONT } from '../../constants'

const AccordionItem = ({ title, content, isActive, onClick }) => {
  const [clickedIdx, setClickedIdx] = useState()

  const handleIndexClick = idx => {
    setClickedIdx(idx)
  }

  return (
    <ContainerDiv>
      <TitleDiv style={{ ...MAZE_FONT.HEADING_LG_24B, fontWeight: 700 }} onClick={onClick}>
        {title}
      </TitleDiv>
      {isActive && (
        <ContentDiv>
          {content.map((item, idx) => (
            <ContentItemDiv
              key={idx}
              style={{
                ...MAZE_FONT.HEADING_SM_20M,
                color: clickedIdx === idx ? MAZE_COLOR.MAIN_GREEN : MAZE_COLOR.BLACK,
              }}
              onClick={() => handleIndexClick(idx)}
            >
              {item}
            </ContentItemDiv>
          ))}
        </ContentDiv>
      )}
    </ContainerDiv>
  )
}

const ContainerDiv = styled.div`
  border-bottom: 1px solid ${MAZE_COLOR.GREY100};
`

const TitleDiv = styled.div`
  transition: background-color 0.3s ease;
  margin: 16px 0px;
  cursor: pointer;
`

const ContentDiv = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding: 20px 20px 36px;
`

const ContentItemDiv = styled.div`
  cursor: pointer;
`

export default AccordionItem
