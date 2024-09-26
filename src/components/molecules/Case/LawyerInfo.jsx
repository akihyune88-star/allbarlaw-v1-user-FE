//* external
import { styled } from 'styled-components'

//* internal
import { EmailIcon, LocationIcon, PhoneIcon } from '../../../assets/icons'
import { MAZE_COLOR, MAZE_FONT, MEDIA_QUERY } from '../../../constants'
import { useMediaQuery } from '../../../hooks'

const LawyerInfo = ({ lawfirmName, lawyerContact, lawyerEmail, lawyerName }) => {
  const { isMobile } = useMediaQuery()

  const contactInfo = [
    { id: 1, svg: LocationIcon, content: lawfirmName },
    { id: 2, svg: EmailIcon, content: lawyerEmail },
    { id: 3, svg: PhoneIcon, content: lawyerContact },
  ]

  return (
    <ContactWrapDiv>
      {lawyerName && <LawyerNameP>{lawyerName} 변호사</LawyerNameP>}
      <ContactInfoDiv>
        {contactInfo.map(
          item =>
            item.content && (
              <div style={{ display: 'flex', gap: 8 }} key={item.id}>
                <item.svg style={{ width: isMobile ? 18 : 24, height: isMobile ? 18 : 24 }} />
                <ContactInfoP>{item.content}</ContactInfoP>
              </div>
            )
        )}
      </ContactInfoDiv>
    </ContactWrapDiv>
  )
}

const ContactWrapDiv = styled.div`
  padding: 24px 0;
  border-top: 1px solid ${MAZE_COLOR.GREY100};

  ${MEDIA_QUERY.mobile} {
    width: 100%;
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

export default LawyerInfo
