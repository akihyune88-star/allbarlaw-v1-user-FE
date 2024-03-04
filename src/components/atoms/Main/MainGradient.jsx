//* react core

//* external
import styled from 'styled-components'

//* internal
import { MainBackground } from '../../../assets/images'
import { BREAK_POINT, MAZE_COLOR, MAZE_FONT } from '../../../constants'

const MainGradient = () => {
  return (
    <div style={{ width: '100%' }}>
      <ImageDiv style={{ color: MAZE_COLOR.WHITE }}>정제된 법률정보 사례 찾기</ImageDiv>
    </div>
  )
}

export default MainGradient

const ImageDiv = styled.div`
  width: 100%;
  height: 320px;
  background-image: url(${MainBackground});
  display: flex;
  justify-content: center;
  padding-top: 80px;
  background-size: cover;
  background-repeat: no-repeat;
  background-position: center;
  ${MAZE_FONT.TITLE_LG_36R}

  @media (max-width: ${BREAK_POINT.MOBILE}px) {
    ${MAZE_FONT.BODY_SM_16M}
    align-items: center;
    padding-top: 0;
    margin: 0 auto;
    height: 100px;
  }
`
