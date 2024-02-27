//* react core

//* external
import styled from 'styled-components'

//* internal
import LikeBox from '../atoms/LikeBox'
import CategoryArrowBox from '../atoms/CategoryArrowBox'
import { VideoImg } from '../../assets/images'
import { BREAK_POINT, MAZE_FONT } from '../../constants'

const VideoCard = () => {
  return (
    <ContainerDiv>
      <img src={VideoImg} alt='VideoImg' style={{ width: '100%', borderRadius: '12px', marginBottom: '10px' }} />
      <LikeAndCategoryWrapperDiv>
        <CategoryArrowBox category='재산범죄' specificCategory='사기/공갈' />
        <LikeBox isLiked={false} count={212} />
      </LikeAndCategoryWrapperDiv>
      <TitleDiv>보이스피싱 인출책에 대한 검찰단계에서 무혐의 처분을 받아낸 사례</TitleDiv>
    </ContainerDiv>
  )
}

export default VideoCard

const ContainerDiv = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  padding: 24px;
  gap: 12px;
  border-radius: 16px;
  box-shadow:
    0px 0px 4px rgba(0, 0, 0, 0.1),
    0px 4px 6px rgba(0, 0, 0, 0.12);
`

const LikeAndCategoryWrapperDiv = styled.div`
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 20px;
`

const TitleDiv = styled.div`
  width: 100%;
  font-family: pretendard;
  font-size: 14px;
  font-weight: 700;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`
