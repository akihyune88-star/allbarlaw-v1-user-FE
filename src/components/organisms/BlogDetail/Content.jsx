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
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter'
import { materialLight } from 'react-syntax-highlighter/dist/cjs/styles/prism'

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
      <StyledMarkdown
        remarkPlugins={[remarkGfm]}
        $fontSize={fontSize}
        components={{
          code({ node, inline, className, children, ...props }) {
            const match = /language-(\w+)/.exec(className || '')
            return !inline && match ? (
              <SyntaxHighlighter language={match[1]} PreTag='div' {...props}>
                {String(children).replace(/\n$/, '')}
              </SyntaxHighlighter>
            ) : (
              <code {...props}>{children}</code>
            )
          },
        }}
      >
        {aiContent}
      </StyledMarkdown>
      <FooterDiv>
        <SympathyWrapperDiv>
          {!isMobile && <Sympathy isLiked={isLiked} likesCount={likesCount} clickLikeFn={toggleLike} type='content' />}
          <Button onClick={openBlogLink}>블로그 바로가기</Button>
        </SympathyWrapperDiv>
        <div style={{ margin: isMobile && '24px' }}>
          <HashTag tags={tags} type='content' />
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
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
`

const ContentHeaderWrapperDiv = styled.div`
  position: relative;
  padding: 25px 0px 18px;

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

const StyledMarkdown = styled(ReactMarkdown)`
  font-family: 'Pretandard-medium';
  letter-spacing: -0.5px;
  font-size: ${({ $fontSize }) => 14 + $fontSize}px;
  line-height: 200%;

  h1 {
    font-size: ${({ $fontSize }) => 19 + $fontSize}px;
  }
  h2 {
    font-size: ${({ $fontSize }) => 18 + $fontSize}px;
    background-color: #08ac0412;
    padding: 10.5px 0 10.5px 20px;
    font-weight: 700;
    margin-bottom: 20px;
    border-radius: 12px;
  }
  h3 {
    font-size: ${({ $fontSize }) => 17 + $fontSize}px;
  }
  h4 {
    font-size: ${({ $fontSize }) => 16 + $fontSize}px;
  }
  h5 {
    font-size: ${({ $fontSize }) => 15 + $fontSize}px;
  }
  h6 {
    font-size: ${({ $fontSize }) => 14 + $fontSize}px;
  }
  p,
  li {
    font-size: ${({ $fontSize }) => 14 + $fontSize}px;
    margin-bottom: 12px;

    :last-child {
      margin-bottom: 0;
    }
  }

  li::marker {
    color: ${MAZE_COLOR.MAIN_GREEN};
  }

  ul,
  ol {
    padding-left: 20px;
    /* list-style-position: inside; */
    list-style-type: disc;

    margin-bottom: 35px;

    :last-child {
      margin-bottom: 0;
    }
  }

  ol {
    list-style-type: decimal;
  }

  ${MEDIA_QUERY.mobile} {
    font-size: ${({ $fontSize }) => 12 + $fontSize}px;
    padding: 0 24px;

    h1 {
      font-size: ${({ $fontSize }) => 15 + $fontSize}px;
    }
    h2 {
      font-size: ${({ $fontSize }) => 14 + $fontSize}px;
      padding: 8px 0px 8px 20px;
      margin-bottom: 8px;
    }
    h3 {
      font-size: ${({ $fontSize }) => 13 + $fontSize}px;
    }
    h4 {
      font-size: ${({ $fontSize }) => 12 + $fontSize}px;
    }
    h5 {
      font-size: ${({ $fontSize }) => 11 + $fontSize}px;
    }
    h6 {
      font-size: ${({ $fontSize }) => 10 + $fontSize}px;
    }
    p,
    li {
      font-size: ${({ $fontSize }) => 12 + $fontSize}px;
    }

    ul,
    ol {
      margin-bottom: 20px;

      :last-child {
        margin-bottom: 0;
      }
    }
  }
`

const FooterDiv = styled.div`
  display: flex;
  flex-direction: column;
  gap: 30px;

  ${MEDIA_QUERY.mobile} {
    align-items: center;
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
