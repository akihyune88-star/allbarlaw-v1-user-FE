//* react core

//* external
import styled from 'styled-components'

//* internal
import { BREAK_POINT, MAZE_COLOR } from '../../../constants'
import { InfoTextBox } from '../../atoms'
import { MobileSwiperBox, WebSwiperBox } from '..'

const LegalCase = ({ categoryBoxHeight, isMobile, list }) => {
  return (
    <ContainerDiv $marginTop={categoryBoxHeight - 100}>
      <InfoTextBox
        color={MAZE_COLOR.WHITE}
        caseInfo={'Allbarlaw Legal Case'}
        description={'올바로에서 엄선한 올바른 법률정보 사례'}
        isMobile={isMobile}
        style={{ marginBottom: isMobile ? '40px' : '32px' }}
      />
      {isMobile ? <MobileSwiperBox list={list} /> : <WebSwiperBox list={list} />}
    </ContainerDiv>
  )
}

export default LegalCase

const ContainerDiv = styled.div`
  background: linear-gradient(to right, #15bdc8, #86e983);
  width: 100%;
  margin-top: ${({ $marginTop }) => `${$marginTop}px`};
  padding: 160px 0px 80px;

  @media (max-width: ${BREAK_POINT.MOBILE}px) {
    margin-top: 0;
    padding: 40px 0px;
  }
`
