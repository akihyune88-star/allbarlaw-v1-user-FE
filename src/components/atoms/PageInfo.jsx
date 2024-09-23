import React, { useState } from 'react'
import { styled } from 'styled-components'
import { MAZE_COLOR, MAZE_FONT, MEDIA_QUERY } from '../../constants'
import { AIRecommendation } from '../molecules'

const PageInfo = ({ imageUrl, titleText, descText, style }) => {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <ContainerDiv $imageUrl={imageUrl} style={style} $isOpen={isOpen}>
      <TitleP>{titleText}</TitleP>
      <DescP>{descText}</DescP>
      <AIRecommendation onOpenChange={setIsOpen} isOpen={isOpen} />
    </ContainerDiv>
  )
}

const ContainerDiv = styled.div`
  width: 100%;
  height: ${({ $isOpen }) => ($isOpen ? '604px' : '404px')};
  display: flex;
  flex-direction: column;
  justify-content: center;
  background-image: url(${({ $imageUrl }) => $imageUrl});
  background-size: cover;
  padding-top: 60px;
  position: relative;

  ${MEDIA_QUERY.mobile} {
    height: ${({ $isOpen }) => ($isOpen ? '424px' : '224px')};
    padding-top: 110px;
  }
`
const TitleP = styled.p`
  ${MAZE_FONT.HEADING_LG_24B};
  color: ${MAZE_COLOR.WHITE};
  text-align: center;

  ${MEDIA_QUERY.mobile} {
    font-size: 20px;
  }
`

const DescP = styled.p`
  ${MAZE_FONT.BODY_LG_18M};
  color: ${MAZE_COLOR.WHITE};
  text-align: center;
  margin-top: 24px;
  white-space: pre-wrap;

  ${MEDIA_QUERY.mobile} {
    font-size: 14px;
    margin-top: 8px;
  }
`

export default PageInfo
