import React from 'react'
import { styled } from 'styled-components'
import { MAZE_COLOR, MAZE_FONT, MEDIA_QUERY } from '../../../constants'

const Content = ({ subTitle, title, desc, image }) => {
  return (
    <ContainerDiv>
      <SubTitleWrapDiv>
        <GreenBoxDiv />
        {subTitle}
      </SubTitleWrapDiv>
      <TitleP>{title}</TitleP>
      <DescriptionP>{desc}</DescriptionP>
      <Image src={image} alt='image' />
    </ContainerDiv>
  )
}

const ContainerDiv = styled.div`
  max-width: 1000px;
  margin: 0 auto;
  border-top: 1px solid ${MAZE_COLOR.GREY50};
  padding-top: 70px;
  display: grid;
  grid-template-columns: 1fr 1fr;
  grid-template-rows: auto 1fr auto auto;
  gap: 12px;

  ${MEDIA_QUERY.mobile} {
    margin: 0px 13px;
    display: flex;
    flex-direction: column;
  }
`

const SubTitleWrapDiv = styled.div`
  ${MAZE_FONT.BODY_SM_16B};
  display: flex;
  align-items: center;
  gap: 4px;
`

const GreenBoxDiv = styled.div`
  width: 11px;
  height: 11px;
  background-color: ${MAZE_COLOR.MAIN_GREEN};
`

const TitleP = styled.p`
  ${MAZE_FONT.TITLE_LG_36B};
  white-space: pre-line;
  grid-column: 1/2;
  grid-row: 2/3;

  ${MEDIA_QUERY.mobile} {
    font-size: 24px;
  }
`

const DescriptionP = styled.p`
  ${MAZE_FONT.BODY_SM_16R};
  line-height: 28px;
  height: 224px;
  grid-column: 2/3;
  grid-row: 3/4;
  white-space: pre-line;
`

const Image = styled.img`
  border-radius: 16px;
  width: 100%;
  grid-column: 1/-1;
  grid-row: 4/-1;
`

export default Content
