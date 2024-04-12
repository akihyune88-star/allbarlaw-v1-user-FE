import React, { useEffect } from 'react'
import { useSnapshot } from 'valtio'
import { VALTIO } from '../../../constants/valtio'
import { css, styled } from 'styled-components'
import { MAZE_COLOR, MAZE_FONT, MEDIA_QUERY } from '../../../constants'
import { EmailIcon, LocationIcon, PhoneIcon, WhiteHeartIcon } from '../../../assets/icons'
import { useMediaQuery } from '../../../hooks'
import { setBlogLike } from '../../../api'
import { HashTag } from '../../molecules/Case'
import { LawyerInfo } from '../../molecules/Case'

const Content = () => {
  const { isMobile } = useMediaQuery()
  const { lawfirmName, lawyerContact, lawyerEmail, lawyerName, aiContent, isLiked, id, likesCount, tags } = useSnapshot(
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

    window.opener.postMessage({ result }, window.location.origin)
    console.log('window.opener', window.opener)
  }, [isLiked])

  return (
    <ContainerDiv>
      <DescTextP>{aiContent}</DescTextP>
      <FooterDiv>
        <HashTag tags={tags} />
        <div>
          3가지 버튼 중에 골라주시면 감사하겠습니다.
          <div style={{ display: 'flex', gap: 20 }}>
            <Button1 onClick={toggleLike} $isLiked={isLiked}>
              {isLiked ? '공감 취소' : '공감하기'}
            </Button1>
            <Button2 onClick={toggleLike} $isLiked={isLiked}>
              {isLiked ? (
                <>
                  <WhiteHeartIcon style={{ width: 20, height: 20 }} fill={MAZE_COLOR.WHITE} />
                  공감 {likesCount}
                </>
              ) : (
                <>
                  <WhiteHeartIcon style={{ width: 20, height: 20 }} />
                  공감 {likesCount}
                </>
              )}
            </Button2>

            <Button2 onClick={toggleLike} $isLiked={isLiked}>
              공감 {likesCount}
            </Button2>
          </div>
        </div>
        <LawyerInfo
          lawfirmName={lawfirmName}
          lawyerContact={lawyerContact}
          lawyerEmail={lawyerEmail}
          lawyerName={lawyerName}
        />
      </FooterDiv>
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

const FooterDiv = styled.div`
  display: flex;
  flex-direction: column;
  gap: 40px;
`

const Button1 = styled.button`
  padding: 8px 12px;
  border-radius: 4px;
  border: ${({ $isLiked }) => ($isLiked ? `1px solid ${MAZE_COLOR.MAIN_GREEN}` : `1px solid ${MAZE_COLOR.GREY100}`)};
  align-self: flex-start;
`

const Button2 = styled.button`
  padding: 8px 20px;
  border-radius: 100px;
  display: flex;
  align-items: center;
  gap: 8px;

  ${({ $isLiked }) =>
    $isLiked
      ? css`
          background-color: ${MAZE_COLOR.MAIN_GREEN};
          border: 1px solid ${MAZE_COLOR.MAIN_GREEN};
          color: ${MAZE_COLOR.WHITE};
        `
      : css`
          border: 1px solid ${MAZE_COLOR.GREY100};
        `};
  align-self: flex-start;
`

export default Content
