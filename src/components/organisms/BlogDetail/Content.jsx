import React, { useEffect } from 'react'
import { useSnapshot } from 'valtio'
import { VALTIO } from '../../../constants/valtio'
import { css, styled } from 'styled-components'
import { MAZE_COLOR, MAZE_FONT, MEDIA_QUERY } from '../../../constants'
import { WhiteHeartIcon } from '../../../assets/icons'
import { setBlogLike } from '../../../api'
import { HashTag } from '../../molecules/Case'
import { LawyerInfo } from '../../molecules/Case'
import { useLocation } from 'react-router-dom'
import { Sympathy } from '../../atoms'

const Content = () => {
  const {
    lawfirmName,
    lawyerContact,
    lawyerEmail,
    lawyerName,
    aiContent,
    isLiked,
    id,
    likesCount,
    tags,
    title,
    fontSize,
  } = useSnapshot(VALTIO.DETAIL_CASE)
  const { pathname } = useLocation()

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
    const history = { pathname, title, type: 'blog' }

    window.opener?.postMessage({ history }, window.location.origin)
  }, [title])

  return (
    <ContainerDiv>
      <DescTextP $fontSize={fontSize}>{aiContent}</DescTextP>
      <FooterDiv>
        <HashTag tags={tags} />
        <SympathyWrapperDiv>
          <Sympathy isLiked={isLiked} likesCount={likesCount} clickLikeFn={toggleLike} />
        </SympathyWrapperDiv>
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
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  min-height: 55vh;
`

const DescTextP = styled.p`
  font-family: 'Pretandard';
  font-size: ${({ $fontSize }) => 14 + $fontSize}px;
  padding: 40px 0;
  line-height: 200%;
  white-space: pre-wrap;

  ${MEDIA_QUERY.mobile} {
    font-size: ${({ $fontSize }) => 12 + $fontSize}px;
    padding: 24px;
  }
`

const SympathyWrapperDiv = styled.div`
  ${MEDIA_QUERY.mobile} {
    padding: 0 24px;
  }
`

const FooterDiv = styled.div`
  display: flex;
  flex-direction: column;
  gap: 40px;
`

export default Content
