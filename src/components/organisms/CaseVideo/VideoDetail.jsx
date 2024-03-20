//* react core
import { useEffect } from 'react'

//* external
import { useNavigate, useSearchParams } from 'react-router-dom'
import { styled } from 'styled-components'

//* internal
import { CaseTitle } from '../../molecules/Case'
import { getVideoDetailApi } from '../../../api'
import { MEDIA_QUERY } from '../../../constants'
import RecommandVideo from './RecommandVideo'
import { Youtube } from './'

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
  max-width: 980px;
  padding-left: 40px;
  padding-right: 40px;

  ${MEDIA_QUERY.mobile} {
    width: 100%;
    padding-left: 0px;
    padding-right: 0px;
  }
`
export default VideoDetail
