//* react core
import { useEffect } from 'react'

//* external
import { css, styled } from 'styled-components'
import { useSnapshot } from 'valtio'
import ReactPlayer from 'react-player'
import { useLocation } from 'react-router-dom'

//* internal
import { VALTIO } from '../../../constants/valtio'
import { MAZE_COLOR, MAZE_FONT, MEDIA_QUERY } from '../../../constants'
import { Ellipse, EmailIcon, LocationIcon, PhoneIcon, WhiteHeartIcon } from '../../../assets/icons'
import { useMediaQuery } from '../../../hooks'
import Button from '../../atoms/Button'
import { setVideoLike } from '../../../api'
import { HashTag, LawyerInfo } from '../../molecules/Case'
import { setHistory } from '../../../Helpers'

const Youtube = () => {
  const {
    source,
    handleName,
    title,
    channelName,
    channelDescription,
    subscriberCount,
    channelThumbnail,
    channelSource,
    isLiked,
    likesCount,
    id,
    tags,
    lawfirmName,
    lawyerContact,
    lawyerEmail,
    lawyerName,
  } = useSnapshot(VALTIO.DETAIL_VIDEO)
  const { isMobile } = useMediaQuery()
  const { pathname } = useLocation()

  const convertSubscribers = number => {
    if (number >= 10000) {
      return number / 10000 + '만명'
    } else if (number >= 1000) {
      return number / 1000 + '천명'
    } else {
      return number + '명'
    }
  }

  const openVideoLink = () => {
    // window.open(channelSource, '_blank')
    window.open('https://www.youtube.com/', '_blank')
  }

  const toggleLike = async () => {
    const { isSuccess, isLiked } = await setVideoLike(id)

    if (isSuccess) {
      VALTIO.DETAIL_VIDEO.isLiked = isLiked
      VALTIO.DETAIL_VIDEO.likesCount = isLiked ? likesCount + 1 : likesCount - 1
    }
  }

  const contactInfo = [
    // { id: 1, svg: LocationIcon, content: lawfirmName },
    { id: 1, svg: LocationIcon, content: '강남' },
    // { id: 2, svg: EmailIcon, content: lawyerEmail },
    { id: 2, svg: EmailIcon, content: 'saffw@naver.com' },
    // { id: 3, svg: PhoneIcon, content: lawyerContact },
    { id: 3, svg: PhoneIcon, content: '01012345678' },
  ]

  useEffect(() => {
    if (title) {
      setHistory('video', pathname, title)
    }
  }, [title])

  return (
    <div>
      <VideoInfoWrapDiv>
        <VideoWrapDiv>
          <ReactPlayer
            url={source}
            width='100%'
            height='100%'
            style={{ position: 'absolute', top: 0, left: 0, borderRadius: 12 }}
          />
        </VideoWrapDiv>
        <TitleP>{title}</TitleP>

        <div>
          <p style={MAZE_FONT.CAPTION_SM_12M}>3가지 버튼 중에 골라주시면 감사하겠습니다.</p>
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
      </VideoInfoWrapDiv>

      <HashTag tags={tags} />

      <LawyerInfo
        lawfirmName={lawfirmName}
        lawyerContact={lawyerContact}
        lawyerEmail={lawyerEmail}
        lawyerName={lawyerName}
      />
      <ChannelInfoWrapDiv>
        <TextWrapDiv>
          <ChannelImage src={channelThumbnail} alt='channelThumbnail' referrerPolicy='no-referrer' />
          <div style={{ overflow: 'hidden' }}>
            <p style={isMobile ? MAZE_FONT.BODY_SM_16B : MAZE_FONT.HEADING_SM_20B}>{channelName}</p>
            <ChannelIdDiv>
              <span style={isMobile ? MAZE_FONT.CAPTION_SM_12M : MAZE_FONT.CAPTION_LG_14M}>{handleName}</span>
              <Ellipse fill={MAZE_COLOR.GREY500} />
              <span style={isMobile ? MAZE_FONT.CAPTION_SM_12M : MAZE_FONT.CAPTION_LG_14M}>
                구독자 {convertSubscribers(subscriberCount)}
              </span>
            </ChannelIdDiv>
            {isMobile || <ChannelDescDiv>{channelDescription}</ChannelDescDiv>}
          </div>
        </TextWrapDiv>
        {isMobile && <ChannelDescDiv>{channelDescription}</ChannelDescDiv>}
        <Button onClick={openVideoLink} selected style={{ fontSize: 14, whiteSpace: 'nowrap', padding: '8px 20px' }}>
          채널 바로가기
        </Button>
      </ChannelInfoWrapDiv>
    </div>
  )
}

const VideoInfoWrapDiv = styled.div`
  padding-bottom: 32px;

  ${MEDIA_QUERY.mobile} {
    padding: 24px;
  }
`

const VideoWrapDiv = styled.div`
  position: relative;
  padding-bottom: 56.25%; /* 16:9 */
`

const TitleP = styled.p`
  ${MAZE_FONT.TITLE_SM_30B};
  padding-top: 32px;
  padding-bottom: 8px;

  ${MEDIA_QUERY.mobile} {
    padding-top: 12px;
    font-size: 18px;
  }
`

const FlexDiv = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
`

const YoutubeIconWrapDiv = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 4px 0;

  p {
    ${MAZE_FONT.BODY_SM_16M};

    ${MEDIA_QUERY.mobile} {
      font-size: 12px;
    }
  }
`

const ChannelInfoWrapDiv = styled.div`
  display: flex;
  align-items: center;
  padding: 20px 0;
  gap: 20px;
  border-top: 1px solid ${MAZE_COLOR.GREY100};
  border-bottom: 1px solid ${MAZE_COLOR.GREY100};

  ${MEDIA_QUERY.mobile} {
    flex-direction: column;
    align-items: stretch;
    padding: 24px;
    gap: 12px;
  }
`

const ChannelImage = styled.img`
  width: 100px;
  height: 100px;
  border-radius: 50%;

  ${MEDIA_QUERY.mobile} {
    width: 40px;
    height: 40px;
  }
`

const TextWrapDiv = styled.div`
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 32px;

  ${MEDIA_QUERY.mobile} {
    align-items: center;
    justify-content: flex-start;
    gap: 8px;
  }
`

const ChannelDescDiv = styled.div`
  ${MAZE_FONT.CAPTION_LG_14M};
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 1;
  -webkit-box-orient: vertical;

  ${MEDIA_QUERY.mobile} {
    font-size: 12px;
    margin-bottom: 4px;
    overflow: hidden;
    text-overflow: ellipsis;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
  }
`

const ChannelIdDiv = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  margin-top: 2px;
  margin-bottom: 12px;

  ${MEDIA_QUERY.mobile} {
    gap: 8px;
  }
`

const ChannelButton = styled.button`
  ${MAZE_FONT.CAPTION_LG_14M};
  color: ${MAZE_COLOR.WHITE};
  padding: 8px 20px;
  background-color: ${MAZE_COLOR.MAIN_GREEN};
  border-radius: 100px;
  white-space: nowrap;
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

export default Youtube
