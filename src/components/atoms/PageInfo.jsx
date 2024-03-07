import React from 'react'
import { styled } from 'styled-components'
import { MAZE_COLOR, MAZE_FONT } from '../../constants'

const PageInfo = ({ imageUrl, titleText, descText, style }) => {
  return (
    <ContainerDiv $imageUrl={imageUrl} style={style}>
      <TitleP>{titleText}</TitleP>
      <DescP>{descText}</DescP>
    </ContainerDiv>
  )
}

const ContainerDiv = styled.div`
  width: 100%;
  height: clamp(120px, 20.93vw, 268px);
  display: flex;
  flex-direction: column;
  justify-content: center;

  background-image: url(${({ $imageUrl }) => $imageUrl});
  background-size: cover;
`

const TitleP = styled.p`
  ${MAZE_FONT.HEADING_LG_24B};
  font-size: clamp(18px, 1.87vw, 24px);
  color: ${MAZE_COLOR.WHITE};
  text-align: center;
`

const DescP = styled.p`
  ${MAZE_FONT.BODY_LG_18M};
  font-size: clamp(12px, 1.4vw, 18px);
  color: ${MAZE_COLOR.WHITE};
  text-align: center;
  margin-top: clamp(8px, 1.87vw, 24px);
  white-space: pre-wrap;
`

export default PageInfo
