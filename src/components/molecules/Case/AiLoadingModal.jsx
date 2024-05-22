//* react core
import { useEffect, useState } from 'react'

//* external
import { css, styled } from 'styled-components'

//* internal
import { MAZE_COLOR, MAZE_FONT, MEDIA_QUERY, ROUTES } from '../../../constants'
import { AllBarLawLogoMid, CheckCircleIcon, CheckIcon, CloseIcon, SeeMoreIcon } from '../../../assets/icons'
import { useInterval, useMediaQuery } from '../../../hooks'
import Loading from '../../atoms/Loading'
import { Button } from '../../atoms'
import { logoEnDefault, logoKoGreen } from '../../../assets/images'

const AiLoadingModal = ({ onClose, aiContent, originalContentLength = 0, id, setPopup }) => {
  const { isMobile } = useMediaQuery()
  const [renderTextArr, setRenderTextArr] = useState([])

  const addCommas = number => {
    return number.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',')
  }

  const textArr = [
    '해당 블로그의 포스팅 글을 분석 중입니다.',
    `블로그 포스팅의 원본 글 ${addCommas(originalContentLength)}자를 찾았습니다.`,
    `AI가 ${addCommas(aiContent.length)}자로 요약하고 있습니다.`,
    `AI가 블로그 포스팅을 요약 중입니다.`,
    `포스팅 글 AI 요약 완료.`,
    `총 ${addCommas(originalContentLength)}자의 원본 글을 ${addCommas(aiContent.length)}자로 요약 완료.`,
  ]

  const newWindowOpen = e => {
    const newWindow = window.open(`${ROUTES.CASE_DETAIL}/${id}`, '_blank')
    setPopup(newWindow)
    onClose()
  }

  useInterval(
    () => {
      setRenderTextArr(textArray => [...textArray, textArr[textArray.length]])
    },
    800,
    renderTextArr >= textArr
  )

  return (
    <>
      <BackgroundDiv onClick={onClose} />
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
          onClick={onClose}
        />
        <LogoImage src={logoKoGreen} alt='logo' />

        {renderTextArr.length !== textArr.length ? (
          <Loading webSize='100px' mobileSize='100px' />
        ) : (
          <CheckCircleIcon style={{ margin: 20 }} width={150} height={140} />
        )}

        <TextWrapper>
          {renderTextArr.map((text, index) =>
            index !== renderTextArr.length - 1 ? (
              <AnalyzingTextDiv key={index}>
                <div style={{ width: 16, margin: 4 }}>
                  <SeeMoreIcon width={16} style={{ margin: 4 }} color={MAZE_COLOR.GREY300} />
                </div>
                <p style={{ color: MAZE_COLOR.GREY300 }}>{text}</p>
              </AnalyzingTextDiv>
            ) : (
              <AnalyzingTextDiv key={index}>
                <div style={{ width: 16, margin: 4 }}>
                  <CheckIcon />
                </div>
                <p>{text}</p>
              </AnalyzingTextDiv>
            )
          )}
        </TextWrapper>

        {renderTextArr.length === textArr.length && (
          <Button onClick={newWindowOpen} selected style={{ maxWidth: 300, width: 'calc(100% - 24px)' }}>
            결과 보러 가기
          </Button>
        )}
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
  z-index: 100;
`

const ContainerDiv = styled.div`
  width: 600px;
  /* height: 600px; */
  background-color: ${MAZE_COLOR.WHITE};
  cursor: default;
  z-index: 100;

  position: fixed;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  border-radius: 16px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 60px 0 55px;

  ${MEDIA_QUERY.mobile} {
    max-width: 500px;
    width: 80%;
    justify-content: flex-start;
    padding: 48px 0;
  }
`

const LogoImage = styled.img`
  width: 200px;
  margin-bottom: 40px;

  ${MEDIA_QUERY.mobile} {
    width: 150px;
    margin-bottom: 10px;
  }
`

const TextWrapper = styled.div`
  height: 260px;

  ${MEDIA_QUERY.mobile} {
    padding: 0 12px;
    height: 250px;
  }
`

const AnalyzingTextDiv = styled.div`
  ${MAZE_FONT.BODY_SM_16M};
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 5px;

  ${MEDIA_QUERY.mobile} {
    ${MAZE_FONT.CAPTION_LG_14M};
  }
`

export default AiLoadingModal
