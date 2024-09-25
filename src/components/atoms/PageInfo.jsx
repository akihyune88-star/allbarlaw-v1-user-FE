import React, { useState } from 'react'
import { styled } from 'styled-components'
import { MAZE_COLOR, MAZE_FONT, MEDIA_QUERY } from '../../constants'
import { AIRecommendation } from '../molecules'

const PageInfo = ({ imageUrl, titleText, descText, style, type }) => {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <ContainerDiv $imageUrl={imageUrl} style={style} $isOpen={isOpen} $type={type}>
      <TitleP>{titleText}</TitleP>
      <DescP>{descText}</DescP>
      <AIRecommendation onOpenChange={setIsOpen} isOpen={isOpen} type={type} />
    </ContainerDiv>
  )
}

const ContainerDiv = styled.div`
  width: 100%;
  height: ${({ $isOpen, $type }) => ($isOpen ? '604px' : '404px')};
  display: flex;
  flex-direction: column;
  justify-content: center;
  background-image: url(${({ $imageUrl }) => $imageUrl});
  background-size: cover;
  padding-top: 60px;
  position: relative;

  ${MEDIA_QUERY.mobile} {
    height: ${({ $isOpen, $type }) => ($isOpen ? ($type === 'blogList' ? '520px' : '650px') : '257px')};
    padding-top: 200px;
    padding-bottom: 75px;
  }
`
const TitleP = styled.p`
  ${MAZE_FONT.HEADING_LG_24B};
  color: ${MAZE_COLOR.WHITE};
  text-align: center;

  ${MEDIA_QUERY.mobile} {
    font-size: 18px;
  }
`

const DescP = styled.p`
  ${MAZE_FONT.BODY_LG_18M};
  color: ${MAZE_COLOR.WHITE};
  text-align: center;
  margin-top: 24px;
  white-space: pre-wrap;

  ${MEDIA_QUERY.mobile} {
    font-size: 12px;
    margin-top: 8px;
  }
`

export default PageInfo
