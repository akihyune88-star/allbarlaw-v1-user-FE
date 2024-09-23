import React, { useEffect, useState } from 'react'
import { useSnapshot } from 'valtio'
import { VALTIO } from '../../../constants/valtio'
import { styled } from 'styled-components'
import { MAZE_COLOR, MAZE_FONT, MEDIA_QUERY } from '../../../constants'
import { FontSetting, Share } from '../../../assets/icons'
import { setBlogLike } from '../../../api'
import { FontSizeSetting, HashTag, ShareBox } from '../../molecules/Case'
import { LawyerInfo } from '../../molecules/Case'
import { useLocation } from 'react-router-dom'
import { useMediaQuery } from '../../../hooks'
import { Sympathy } from '../../atoms'

const Content = () => {
  const [toggle, setToggle] = useState({ fontSetting: false, share: false })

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
    source,
  } = useSnapshot(VALTIO.DETAIL_CASE)
  const { pathname } = useLocation()
  const { isMobile } = useMediaQuery()

  const iconWidth = isMobile ? '42' : '48'
  const iconHeight = isMobile ? '34' : '40'

  const toggleFontBox = e => {
    e.stopPropagation()
    setToggle(prev => ({
      fontSetting: !prev.fontSetting,
      share: false,
    }))
  }

  const toggleShareBox = e => {
    e.stopPropagation()
    setToggle(prev => ({
      fontSetting: false,
      share: !prev.share,
    }))
  }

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

  const openBlogLink = () => {
    window.open(source, '_blank')
  }

  useEffect(() => {
    const history = { pathname, title, type: 'blog' }

    window.opener?.postMessage({ history }, window.location.origin)

    const handleScroll = () => {
      setToggle({
        fontSetting: false,
        share: false,
      })
    }

    window.addEventListener('scroll', handleScroll)

    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [title])

  return (
    <ContainerDiv>
      <ContentHeaderWrapperDiv>
        {isMobile && <Sympathy isLiked={isLiked} likesCount={likesCount} clickLikeFn={toggleLike} type='content' />}
        <IconWrapperDiv>
          <FontSetting
            width={iconWidth}
            height={iconHeight}
            onClick={toggleFontBox}
            style={{ cursor: 'pointer', zIndex: toggle.share ? '10' : '0' }}
          />
          <Share
            width={iconWidth}
            height={iconHeight}
            onClick={toggleShareBox}
            style={{ cursor: 'pointer', zIndex: toggle.fontSetting ? '10' : '0' }}
          />
        </IconWrapperDiv>
        {toggle.fontSetting && <FontSizeSetting toggle={toggle} setToggle={setToggle} />}
        {toggle.share && <ShareBox toggle={toggle} setToggle={setToggle} />}
      </ContentHeaderWrapperDiv>
      <DescTextP $fontSize={fontSize}>{aiContent}</DescTextP>
      <FooterDiv>
        <HashTag tags={tags} />
        <SympathyWrapperDiv>
          {!isMobile && <Sympathy isLiked={isLiked} likesCount={likesCount} clickLikeFn={toggleLike} type='content' />}
          <Button onClick={openBlogLink}>블로그 바로가기</Button>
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
  /* justify-content: space-between; */
  /* min-height: 55vh; */
`

const ContentHeaderWrapperDiv = styled.div`
  position: relative;
  padding: 25px 0px 15px;

  ${MEDIA_QUERY.mobile} {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 16px 26px 10px;
  }
`

const IconWrapperDiv = styled.div`
  display: flex;
  justify-content: flex-end;
  align-items: center;
  gap: 10px;
`

const DescTextP = styled.p`
  font-family: 'Pretandard';
  font-size: ${({ $fontSize }) => 15 + $fontSize}px;
  line-height: 200%;
  white-space: pre-wrap;
  margin-bottom: 30px;

  ${MEDIA_QUERY.mobile} {
    font-size: ${({ $fontSize }) => 11 + $fontSize}px;
    padding: 0px 24px;
    margin-bottom: 24px;
  }
`

const FooterDiv = styled.div`
  display: flex;
  flex-direction: column;
  gap: 30px;

  ${MEDIA_QUERY.mobile} {
    gap: 0px;
  }
`

const SympathyWrapperDiv = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 10px;
`

const Button = styled.button`
  ${MAZE_FONT.BODY_SM_16M}
  background-color: ${MAZE_COLOR.MAIN_GREEN};
  color: ${MAZE_COLOR.WHITE};
  border-radius: 25px;
  height: 40px;
  padding: 0 16px;

  ${MEDIA_QUERY.mobile} {
    height: 70px;
    font-size: 18px;
    font-weight: 700;
    position: fixed;
    left: 0;
    bottom: 0;
    width: 100%;
    padding: 0;
    border-radius: 0px;
  }
`

export default Content
