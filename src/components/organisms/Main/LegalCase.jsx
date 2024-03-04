//* react core

//* external
import styled from 'styled-components'

//* internal
import { MAZE_COLOR, MAZE_FONT } from '../../../constants'

const LegalCase = () => {
  return (
    <ContainerDiv>
      <TextDiv>
        <div style={{ ...MAZE_FONT.HEADING_SM_20M, color: MAZE_COLOR.WHITE }}>Allbarlaw Legal Case</div>
        <div style={{ ...MAZE_FONT.TITLE_LG_36B, color: MAZE_COLOR.WHITE, fontWeight: '700' }}>
          올바로에서 엄선한 올바른 법률정보 사례
        </div>
      </TextDiv>
    </ContainerDiv>
  )
}

export default LegalCase

const ContainerDiv = styled.div`
  background: linear-gradient(to right, #15bdc8, #86e983);
  width: 100%;
  margin-top: 356px;
  padding-top: 160px;
`

const TextDiv = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
`
