//* react core

//* external
import styled from 'styled-components'

//* internal
import { MAZE_COLOR, MAZE_FONT, MEDIA_QUERY } from '../../../constants'
import { useMediaQuery } from '../../../hooks'
import { MailIconBig, MailIconSmall } from '../../../assets/icons'

const ContactUs = () => {
  const { isMobile } = useMediaQuery()

  return (
    <ContainerDiv>
      <div style={{ ...(isMobile ? MAZE_FONT.HEADING_SM_20B : MAZE_FONT.TITLE_LG_36B) }}>Contact Us</div>
      <TextWrapperDiv style={{ ...(isMobile ? MAZE_FONT.CAPTION_SM_12M : MAZE_FONT.BODY_SM_16M) }}>
        <div>운영중인 블로그(문서), 영상도 등록 가능합니다.</div>
        <div>제휴/블로그 등록은 메일로 상담 요청하세요.</div>
        <div>* 심사를 통과한 컨텐츠에 한하여 회신을 드립니다.</div>
      </TextWrapperDiv>
      <EMailLinkDiv>
        {isMobile ? <MailIconSmall /> : <MailIconBig />}
        <div style={{ ...(isMobile ? MAZE_FONT.CAPTION_LG_14M : MAZE_FONT.HEADING_SM_20M), color: MAZE_COLOR.WHITE }}>
          allbarlaw@allbarlaw.com 
        </div>
      </EMailLinkDiv>
    </ContainerDiv>
  )
}

export default ContactUs

const ContainerDiv = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding: 80px 0px;
  gap: 40px;

  ${MEDIA_QUERY.mobile} {
    padding: 40px 0px;
    gap: 20px;
  }
`

const TextWrapperDiv = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
`

const EMailLinkDiv = styled.div`
  display: flex;
  align-items: center;
  background-color: ${MAZE_COLOR.MAIN_GREEN};
  border-radius: 60px;
  padding: 12px 24px;
  gap: 12px;

  ${MEDIA_QUERY.mobile} {
    padding: 12px 20px;
  }
`
