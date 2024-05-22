import React from 'react'
import { AllBarLawIcon } from '../../../assets/icons'
import { styled } from 'styled-components'
import { MAZE_COLOR, MAZE_FONT, MEDIA_QUERY } from '../../../constants'
import { useMediaQuery } from '../../../hooks'

const AiGradient = () => {
  const { isMobile } = useMediaQuery()
  return (
    <ContainerDiv>
      <GradintDiv>
        <AllBarLawIcon width={isMobile ? 14 : 20} height={isMobile ? 14 : 20} color={MAZE_COLOR.WHITE} />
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
