//* external
import { styled } from 'styled-components'
import { useSnapshot } from 'valtio'
import ReactPlayer from 'react-player'

//* internal
import { VALTIO } from '../../../constants/valtio'
import { MAZE_COLOR, MAZE_FONT, MEDIA_QUERY } from '../../../constants'
import { Ellipse } from '../../../assets/icons'
import { useMediaQuery } from '../../../hooks'
import Button from '../../atoms/Button'
import { setVideoLike } from '../../../api'
import { Sympathy } from '../../atoms'

const Youtube = () => {
  const {
    source,
    handleName,
    title,
    publishedAt,
    channelName,
    channelDescription,
    subscriberCount,
    channelThumbnail,
    channelSource,
    isLiked,
    likesCount,
    id,
  } = useSnapshot(VALTIO.DETAIL_VIDEO)
  const { isMobile } = useMediaQuery()

  const date = () => {
    const date = new Date(publishedAt)
    const month = date.getMonth() + 1
    const day = date.getDate()
    return `${date.getFullYear()}.${month.toString().padStart(2, '0')}.${day.toString().padStart(2, '0')}`
  }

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
        <FlexDiv>
          <Sympathy likesCount={likesCount} />
          <Button
            style={{
              borderRadius: 4,
              padding: '8px 12px',
              border: `1px solid ${isLiked ? MAZE_COLOR.MAIN_GREEN : MAZE_COLOR.GREY50}`,
            }}
            onClick={toggleLike}
          >
            {isLiked ? '공감 취소' : '공감하기'}
          </Button>
        </FlexDiv>
      </VideoInfoWrapDiv>
      <ChannelInfoWrapDiv>
        <TextWrapDiv>
          <ChannelImage src={channelThumbnail} alt='channelThumbnail' />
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
  flex-direction: column;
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

export default Youtube
