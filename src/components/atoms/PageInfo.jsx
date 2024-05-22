import React from 'react'
import { styled } from 'styled-components'
import { MAZE_COLOR, MAZE_FONT, MEDIA_QUERY } from '../../constants'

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
  height: 240px;
  display: flex;
  flex-direction: column;
  justify-content: center;

  background-image: url(${({ $imageUrl }) => $imageUrl});
  background-size: cover;
  padding-top: 60px;

  ${MEDIA_QUERY.mobile} {
    height: 222px;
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
