import React from 'react'
import { styled } from 'styled-components'
import { MAZE_COLOR, MAZE_FONT, MEDIA_QUERY } from '../../../constants'

const AiGradient = () => {
  return (
    <ContainerDiv>
      <GradintDiv>
        <TextP>블로그 AI 요약</TextP>
      </GradintDiv>
    </ContainerDiv>
  )
}

const ContainerDiv = styled.div`
  padding-top: 64px;

  ${MEDIA_QUERY.mobile} {
    padding-top: 112px;
  }
`

const GradintDiv = styled.div`
  background: linear-gradient(to right, #15bdc8, #86e983);
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 8px;
  padding: 15px;

  ${MEDIA_QUERY.mobile} {
    padding: 6.5px;
  }
`

const TextP = styled.p`
  ${MAZE_FONT.CAPTION_LG_14B};
  color: ${MAZE_COLOR.WHITE};

  ${MEDIA_QUERY.mobile} {
    font-size: 12px;
  }
`

export default AiGradient
