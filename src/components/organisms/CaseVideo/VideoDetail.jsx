//* react core
import { useEffect } from 'react'

//* external
import { useNavigate, useParams } from 'react-router-dom'
import { styled } from 'styled-components'

//* internal
import { CaseTitle } from '../../molecules/Case'
import { getVideoDetailApi } from '../../../api'
import { MEDIA_QUERY } from '../../../constants'
import { Youtube } from './'

const VideoDetail = () => {
  const navigate = useNavigate()
  const { id: videoId } = useParams()

  const getVideoData = async () => {
    const { isSuccess } = await getVideoDetailApi(videoId)

    if (!isSuccess) {
      navigate(-1)
    }
  }
  useEffect(() => {
    getVideoData()
  }, [videoId])

  return (
    <ContainerDiv>
      <CaseTitle />
      <Youtube />
      {/* <RecommandVideo /> */}
    </ContainerDiv>
  )
}

const ContainerDiv = styled.div`
  max-width: 980px;
  padding-left: 40px;
  padding-right: 40px;
  padding-top: 32px;

  ${MEDIA_QUERY.mobile} {
    width: 100%;
    padding: 0px;
  }
`
export default VideoDetail
