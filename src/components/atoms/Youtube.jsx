//* external
import { styled } from 'styled-components'
import { useSnapshot } from 'valtio'
import ReactPlayer from 'react-player'

//* internal
import { VALTIO } from '../../constants/valtio'
import { MAZE_COLOR, MAZE_FONT, MEDIA_QUERY } from '../../constants'
import { Ellipse, HeartIconSmall, YoutubeIcon } from '../../assets/icons'
import { useMediaQuery } from '../../hooks'
import Button from './Button'

const Youtube = () => {
  const {
    source,
    handleName,
    title,
    publishedAt,
    likesCount,
    isLiked,
    channelName,
    channelDescription,
    subscriberCount,
    channelThumbnail,
    channelSource,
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
          <YoutubeIconWrapDiv>
            <YoutubeIcon style={{ width: isMobile ? 18 : 24 }} />
            <p>YouTube</p>
            <p style={{ color: MAZE_COLOR.GREY500 }}>{date()}</p>
          </YoutubeIconWrapDiv>

          <LikeButton>
            <HeartIconSmall fill={isLiked ? MAZE_COLOR.MAIN_GREEN : 'none'} />
            {likesCount}
          </LikeButton>
        </FlexDiv>
      </VideoInfoWrapDiv>
      <ChannelInfoWrapDiv>
        <TextWrapDiv>
          <ChannelImage src={channelThumbnail} alt='channelThumbnail' />
          <div>
            <p style={isMobile ? MAZE_FONT.BODY_SM_16B : MAZE_FONT.HEADING_SM_20B}>{channelName}</p>
            <ChannelIdDiv>
              <span style={isMobile ? MAZE_FONT.CAPTION_SM_12M : MAZE_FONT.CAPTION_LG_14M}>{handleName}</span>
              <Ellipse fill={MAZE_COLOR.GREY500} />
              <span style={isMobile ? MAZE_FONT.CAPTION_SM_12M : MAZE_FONT.CAPTION_LG_14M}>
                {convertSubscribers(subscriberCount)}
              </span>
            </ChannelIdDiv>
            {isMobile || <p style={MAZE_FONT.CAPTION_LG_14M}>{channelDescription}</p>}
          </div>
        </TextWrapDiv>
        {isMobile && <p style={{ ...MAZE_FONT.CAPTION_SM_12M, marginBottom: 4 }}>{channelDescription}</p>}
        <Button
          onClick={() => window.open(channelSource, '_blank')}
          selected
          style={{ fontSize: 14, whiteSpace: 'nowrap' }}
        >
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

const LikeButton = styled.button`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 16px;
  border-radius: 100px;
  ${MAZE_FONT.CAPTION_LG_14B};
  color: ${MAZE_COLOR.MAIN_GREEN};
  background-color: rgba(8, 172, 4, 0.05);
  cursor: pointer;

  ${MEDIA_QUERY.mobile} {
    font-size: 12px;
  }
`

const ChannelInfoWrapDiv = styled.div`
  display: flex;
  padding: 20px 0;
  align-items: flex-start;
  gap: 32px;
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
