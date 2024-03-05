//* react core

//* external
import styled from 'styled-components'

//* internal
import { MAZE_COLOR } from '../../../constants'
import { InfoTextBox } from '../../atoms'
import SwiperBox from './SwiperBox'

const LegalCase = () => {
  return (
    <ContainerDiv>
      <InfoTextBox
        color={MAZE_COLOR.WHITE}
        caseInfo={'Allbarlaw Legal Case'}
        description={'올바로에서 엄선한 올바른 법률정보 사례'}
      />
      <SwiperBox />
    </ContainerDiv>
  )
}

export default LegalCase

const ContainerDiv = styled.div`
  background: linear-gradient(to right, #15bdc8, #86e983);
  width: 100%;
  margin-top: 356px;
  padding: 160px 0px 80px;
`
