//* react core

//* external
import styled from 'styled-components'

//* internal
import { IntroBackground } from '../../../assets/images'
import { MAZE_COLOR, MAZE_FONT, MEDIA_QUERY } from '../../../constants'
import { useMediaQuery } from '../../../hooks'

const AIRunning = () => {
  const { isMobile } = useMediaQuery()

  return (
    <ContainerDiv>
      <div style={{ ...(isMobile ? MAZE_FONT.BODY_LG_18B : MAZE_FONT.TITLE_LG_36B), color: MAZE_COLOR.WHITE }}>
        올바로의 AI RUNNING 기술
      </div>
      <TextWrapperDiv
        style={{ ...(isMobile ? MAZE_FONT.CAPTION_SM_12M : MAZE_FONT.HEADING_SM_20M), color: MAZE_COLOR.WHITE }}
      >
        <div>N사 및 D사의 공개된 수천만 건의 법률사례를 취합하여</div>
        <div>올바로의 법률 전문 디렉터가 엄선하여</div>
        <div>AI 시스템에 등록된 정제된 정보만 보여드립니다.</div>
      </TextWrapperDiv>
      <TextWrapperDiv
        style={{ ...(isMobile ? MAZE_FONT.CAPTION_SM_12B : MAZE_FONT.HEADING_SM_20B), color: MAZE_COLOR.WHITE }}
      >
        <div>ALLBarLaw AI가</div>
        <div>정제된 법률정보를</div>
        <div>취합하고 분석하여 요약합니다.</div>
      </TextWrapperDiv>
    </ContainerDiv>
  )
}

export default AIRunning

const ContainerDiv = styled.div`
  width: 100%;
  height: 418px;
  background-image: url(${IntroBackground});
  background-size: cover;
  background-repeat: no-repeat;
  background-position: center;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding: 80px 0px;
  gap: 20px;

  ${MEDIA_QUERY.mobile} {
    height: 231px;
    padding: 40px 0px;
    gap: 12px;
  }
`

const TextWrapperDiv = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
`
