import React, { useEffect } from 'react'
import { useSnapshot } from 'valtio'
import { VALTIO } from '../../../constants/valtio'
import { styled } from 'styled-components'
import { MAZE_COLOR, MAZE_FONT, MEDIA_QUERY } from '../../../constants'
import { EmailIcon, LocationIcon, PhoneIcon } from '../../../assets/icons'
import { useMediaQuery } from '../../../hooks'
import { setBlogLike } from '../../../api'

const Content = () => {
  const { isMobile } = useMediaQuery()
  const { lawfirmName, lawyerContact, lawyerEmail, lawyerName, aiContent, isLiked, id, likesCount } = useSnapshot(
    VALTIO.DETAIL_CASE
  )

  const contactInfo = [
    { id: 1, svg: LocationIcon, content: lawfirmName },
    { id: 2, svg: EmailIcon, content: lawyerEmail },
    { id: 3, svg: PhoneIcon, content: lawyerContact },
  ]

  const toggleLike = async () => {
    const { isSuccess, isLiked } = await setBlogLike(id)

    if (isSuccess) {
      VALTIO.DETAIL_CASE.isLiked = isLiked
      VALTIO.DETAIL_CASE.likesCount = isLiked ? likesCount + 1 : likesCount - 1
      VALTIO.CASE_LIST.pickCases.map(pickCase => {
        if (pickCase.id === id) {
          pickCase.isLiked = isLiked
          pickCase.likesCount = isLiked ? pickCase.likesCount + 1 : pickCase.likesCount - 1
        }
        return pickCase
      })

      VALTIO.CASE_LIST.blogCases.map(blogCase => {
        if (blogCase.id === id) {
          blogCase.isLiked = isLiked
          blogCase.likesCount = isLiked ? blogCase.likesCount + 1 : blogCase.likesCount - 1
        }
        return blogCase
      })
    }
  }

  useEffect(() => {
    const result = { blogId: id, isLiked }

    // popup을 연 부모 window에 데이터 메시지 전송
    window.opener.postMessage({ result }, window.location.origin)
    console.log('window.opener', window.opener)
  }, [isLiked])

  return (
    <ContainerDiv>
      <DescTextP>{aiContent}</DescTextP>
      <Button onClick={toggleLike} $isLiked={isLiked}>
        {isLiked ? '공감 취소' : '공감하기'}
      </Button>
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

const Button = styled.button`
  padding: 8px 12px;
  border-radius: 4px;
  border: ${({ $isLiked }) => ($isLiked ? `1px solid ${MAZE_COLOR.MAIN_GREEN}` : `1px solid ${MAZE_COLOR.GREY50}`)};
  align-self: flex-start;
`

export default Content
