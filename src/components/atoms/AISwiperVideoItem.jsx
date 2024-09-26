//* react core
import React from 'react'

//* external
import styled from 'styled-components'
import { useNavigate } from 'react-router-dom'

//* internal
import { MAZE_COLOR, MAZE_FONT, MEDIA_QUERY, ROUTES } from '../../constants'

const AISwiperVideoItem = ({ thumbnail, title, id, channelName, channelThumbnail, lawyerName, subscriberCount }) => {
  const navigate = useNavigate()

  const clickCardHandler = () => {
    navigate(`${ROUTES.CASE_VIDEO}/${id}`)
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
    <ContainerDiv onClick={clickCardHandler}>
      <InfoContainerDiv>
        <ChannelImage src={channelThumbnail} alt='thumbnail' referrerPolicy='no-referrer' />
        <ChannelInfoWrapDiv>
          <div>구독자 {convertSubscribers(subscriberCount)}</div>
          <div>{lawyerName} 변호사</div>
        </ChannelInfoWrapDiv>
      </InfoContainerDiv>
      <VideoContainerDiv>
        <YoutubeImage src={thumbnail} alt='thumbnail' referrerPolicy='no-referrer' />
        <VideoInfoWrapDiv>
          <DescP>{channelName}</DescP>
          <TitleP>{title}</TitleP>
        </VideoInfoWrapDiv>
      </VideoContainerDiv>
    </ContainerDiv>
  )
}

export default React.memo(AISwiperVideoItem)

const ContainerDiv = styled.div`
  width: 470px;
  min-height: 185px;
  background-color: ${MAZE_COLOR.WHITE};
  display: flex;
  flex-direction: column;
  gap: 15px;
  cursor: pointer;
  box-sizing: border-box;
  border-radius: 32px;
  overflow: hidden;
  padding: 25px;

  ${MEDIA_QUERY.mobile} {
    padding: 18px;
    gap: 12px;
    border-radius: 18px;
  }
`

const InfoContainerDiv = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
`

const ChannelInfoWrapDiv = styled.div`
  ${MAZE_FONT.CAPTION_LG_14M}
  display: flex;
  gap: 5px;

  ${MEDIA_QUERY.mobile} {
    ${MAZE_FONT.CAPTION_SM_12M}
    flex-direction: column;
    gap: 0px;
  }
`

const ChannelImage = styled.img`
  width: 39px;
  height: 39px;
  border-radius: 50%;

  ${MEDIA_QUERY.mobile} {
    width: 38px;
    height: 38px;
  }
`

const VideoContainerDiv = styled.div`
  display: flex;
  gap: 15px;

  ${MEDIA_QUERY.mobile} {
    flex-direction: column;
    gap: 12px;
  }
`

const YoutubeImage = styled.img`
  width: 146px;
  height: 82px;
  border-radius: 12px;

  ${MEDIA_QUERY.mobile} {
    width: 100%;
    height: 126px;
  }
`

const VideoInfoWrapDiv = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;

  ${MEDIA_QUERY.mobile} {
    gap: 8px;
  }
`

const DescP = styled.p`
  ${MAZE_FONT.BODY_SM_16B}

  ${MEDIA_QUERY.mobile} {
    ${MAZE_FONT.CAPTION_SM_12B}
  }
`

const TitleP = styled.p`
  ${MAZE_FONT.BODY_LG_18B}
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;

  ${MEDIA_QUERY.mobile} {
    ${MAZE_FONT.CAPTION_LG_14B}
    height: 40px;
  }
`
