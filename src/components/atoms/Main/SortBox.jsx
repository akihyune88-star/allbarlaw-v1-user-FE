//* react core

//* external
import styled from 'styled-components'

//* internal
import MazeButton from '../../atoms/Button'
import { MAZE_COLOR, MAZE_FONT } from '../../../constants'

const SortBox = () => {
  return (
    <ContainerDiv>
      <InfoWrapperDiv>
        <div style={{ ...MAZE_FONT.CAPTION_SM_12M }}>
          올바른 법률정보
          <span style={{ ...MAZE_FONT.CAPTION_SM_12B, color: MAZE_COLOR.MAIN_GREEN, fontWeight: 700 }}>총 1,100건</span>
        </div>
        <div style={{ fontFamily: 'Pretandard', fontSize: '10px' }}>
          [블로그 정보 <span style={{ color: MAZE_COLOR.MAIN_GREEN }}>1,000건</span> + 동영상{' '}
          <span style={{ color: MAZE_COLOR.MAIN_GREEN }}>100건</span>]
        </div>
      </InfoWrapperDiv>
    </ContainerDiv>
  )
}

export default SortBox

const ContainerDiv = styled.div`
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px 24px;
  border-bottom: 1px solid ${MAZE_COLOR.GREY50};
`

const InfoWrapperDiv = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`
