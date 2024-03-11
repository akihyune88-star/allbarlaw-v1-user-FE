//* react core
import React, { useState } from 'react'

//* external
import styled from 'styled-components'

//* internal
import { MAZE_COLOR, MAZE_FONT } from '../../constants'
import { useSearchParams } from 'react-router-dom'

const AccordionItem = ({ title, content, categoryId, isActive, onClick }) => {
  const [searchParams, setSearchParams] = useSearchParams()
  const [clickedId, setClickedId] = useState(Number(searchParams.get('category') ?? 1))

  const handleIndexClick = id => {
    setClickedId(id)
    sessionStorage.setItem('subCategoryId', id)
    sessionStorage.setItem('categoryId', categoryId)
    setSearchParams({ category: id })
  }
  return (
    <ContainerDiv>
      <TitleDiv style={{ ...MAZE_FONT.BODY_SM_16B }} onClick={onClick}>
        {title}
        {isActive && (
          <ContentDiv>
            {content.map(item => (
              <ContentItemDiv
                key={item.id}
                style={{
                  ...MAZE_FONT.CAPTION_LG_14M,
                  color: clickedId === item.id ? MAZE_COLOR.MAIN_GREEN : MAZE_COLOR.BLACK,
                }}
                onClick={() => handleIndexClick(item.id)}
              >
                {item.subcategoryName}
              </ContentItemDiv>
            ))}
          </ContentDiv>
        )}
      </TitleDiv>
    </ContainerDiv>
  )
}

const ContainerDiv = styled.div`
  border-bottom: 1px solid ${MAZE_COLOR.GREY100};
`

const TitleDiv = styled.div`
  transition: background-color 0.3s ease;
  margin: 12px 0px;
  cursor: pointer;
`

const ContentDiv = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding-top: 20px;
  padding-left: 24px;
`

const ContentItemDiv = styled.div`
  cursor: pointer;
`

export default AccordionItem
