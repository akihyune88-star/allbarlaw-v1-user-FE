//* react core
import React, { useEffect } from 'react'

//* external
import { styled } from 'styled-components'

//* internal
import { MAZE_COLOR, MAZE_FONT, MEDIA_QUERY } from '../../../constants'
import { AllBarLawLogoMid, CloseIcon } from '../../../assets/icons'
import { useMediaQuery } from '../../../hooks'
import Loading from '../../atoms/Loading'
import { useSnapshot } from 'valtio'
import { VALTIO } from '../../../constants/valtio'

const AiLoadingModal = ({ setIsLoading }) => {
  const { isMobile } = useMediaQuery()
  const { originalContentLength, aiContent } = useSnapshot(VALTIO.DETAIL_CASE)

  const modalClose = () => {
    setIsLoading(false)
  }

  useEffect(() => {
    const modalAutoClose = setTimeout(() => {
      modalClose()
    }, 2000)

    return () => {
      clearTimeout(modalAutoClose)
    }
  }, [])

  const addCommas = number => {
    return number.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',')
  }
  return (
    <>
      <BackgroundDiv />
      <ContainerDiv>
        <CloseIcon
          style={{
            position: 'absolute',
            top: 20,
            right: 20,
            width: isMobile ? 20 : 40,
            height: isMobile ? 20 : 40,
            cursor: 'pointer',
          }}
          onClick={modalClose}
        />
        <AllBarLawLogoMid color={MAZE_COLOR.MAIN_GREEN} />
        <LogoTextP>당신의 억울함, 올바로!</LogoTextP>
        <p style={MAZE_FONT.CAPTION_LG_14B}>
          전체 <span style={{ color: MAZE_COLOR.RED }}>{addCommas(originalContentLength)}자</span>에서{' '}
          <span style={{ color: MAZE_COLOR.RED }}>{addCommas(aiContent.length)}자</span>로 요약하고 있습니다.
        </p>
        <AnalyzingTextP>블로그 사례 AI 분석 중...</AnalyzingTextP>
        <Loading webSize='160px' mobileSize='120px' />
      </ContainerDiv>
    </>
  )
}

const BackgroundDiv = styled.div`
  position: fixed;
  background-color: rgba(0, 0, 0, 0.3);
  backdrop-filter: blur(3px);
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
`

const ContainerDiv = styled.div`
  width: 600px;
  height: 600px;
  background-color: ${MAZE_COLOR.WHITE};

  position: fixed;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  border-radius: 16px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 60px 0;

  ${MEDIA_QUERY.mobile} {
    width: 312px;
    height: 458px;
    justify-content: flex-start;
    padding: 40px 0;
  }
`

const LogoTextP = styled.p`
  ${MAZE_FONT.BODY_SM_16B};
  color: ${MAZE_COLOR.MAIN_GREEN};
  margin-top: 8px;
  margin-bottom: 60px;

  ${MEDIA_QUERY.mobile} {
    font-size: 14px;
    margin-bottom: 40px;
  }
`

const AnalyzingTextP = styled.p`
  ${MAZE_FONT.TITLE_SM_30B};
  margin-top: 8px;

  ${MEDIA_QUERY.mobile} {
    ${MAZE_FONT.HEADING_LG_24B};
  }
`

export default AiLoadingModal
