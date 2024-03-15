import React from 'react'
import { useSnapshot } from 'valtio'
import { VALTIO } from '../../../constants/valtio'
import { styled } from 'styled-components'
import { MAZE_COLOR, MAZE_FONT, MEDIA_QUERY } from '../../../constants'
import { EmailIcon, LocationIcon, PhoneIcon } from '../../../assets/icons'
import { useMediaQuery } from '../../../hooks'

const Content = () => {
  const { isMobile } = useMediaQuery()
  const { lawfirmName, lawyerContact, lawyerEmail, lawyerName, aiContent } = useSnapshot(VALTIO.DETAIL_CASE)

  const contactInfo = [
    { id: 1, svg: LocationIcon, content: lawfirmName },
    { id: 2, svg: EmailIcon, content: lawyerEmail },
    { id: 3, svg: PhoneIcon, content: lawyerContact },
  ]
  return (
    <ContainerDiv>
      <DescTextP>{aiContent}</DescTextP>
      <ContactWrapDiv>
        <LawyerNameP>{lawyerName} 변호사</LawyerNameP>
        <ContactInfoDiv>
          {contactInfo.map(item => (
            <div style={{ display: 'flex', gap: 8 }} key={item.id}>
              <item.svg style={{ width: isMobile ? 18 : 24, height: isMobile ? 18 : 24 }} />
              <ContactInfoP>{item.content}</ContactInfoP>
            </div>
          ))}
        </ContactInfoDiv>
      </ContactWrapDiv>
    </ContainerDiv>
  )
}

const ContainerDiv = styled.div`
  max-width: 700px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  min-height: 55vh;
`

const DescTextP = styled.p`
  ${MAZE_FONT.BODY_SM_16M};
  padding: 40px 0;
  line-height: 200%;

  ${MEDIA_QUERY.mobile} {
    font-size: 12px;
    padding: 24px;
  }
`

const ContactWrapDiv = styled.div`
  padding: 24px 0;
  border-top: 1px solid ${MAZE_COLOR.GREY100};

  ${MEDIA_QUERY.mobile} {
    padding: 24px;
  }
`

const LawyerNameP = styled.p`
  ${MAZE_FONT.HEADING_SM_20B};
  padding-bottom: 16px;

  ${MEDIA_QUERY.mobile} {
    font-size: 16px;
  }
`

const ContactInfoDiv = styled.div`
  display: flex;
  align-items: center;
  gap: 24px;

  ${MEDIA_QUERY.mobile} {
    flex-direction: column;
    align-items: flex-start;
    gap: 12px;
  }
`

const ContactInfoP = styled.p`
  ${MAZE_FONT.BODY_SM_16M};

  ${MEDIA_QUERY.mobile} {
    font-size: 12px;
  }
`

export default Content
