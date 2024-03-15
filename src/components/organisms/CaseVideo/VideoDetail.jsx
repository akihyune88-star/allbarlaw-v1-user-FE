import React, { useEffect } from 'react'
import { CaseTitle } from '../../molecules/Case'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { getVideoDetailApi } from '../../../api'
import { MEDIA_QUERY } from '../../../constants'
import { styled } from 'styled-components'
import { Youtube } from '../../atoms'
import RecommandVideo from './RecommandVideo'

const VideoDetail = () => {
  const navigate = useNavigate()
  const [searchParams, setSearchParams] = useSearchParams()
  const videoId = searchParams.get('video')

  const getVideoData = async () => {
    const { isSuccess } = await getVideoDetailApi(videoId)

    if (!isSuccess) {
      navigate(-1)
    }
  }
  useEffect(() => {
    getVideoData()
  }, [])

  return (
    <ContainerDiv>
      <CaseTitle />
      <Youtube />
      <RecommandVideo />
    </ContainerDiv>
  )
}

const ContainerDiv = styled.div`
  padding-left: 40px;
  padding-right: 40px;

  ${MEDIA_QUERY.mobile} {
    width: 100%;
    padding-left: 0px;
    padding-right: 0px;
  }
`
export default VideoDetail
