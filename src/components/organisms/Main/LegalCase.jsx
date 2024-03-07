//* react core

//* external
import styled from 'styled-components'

//* internal
import { BREAK_POINT, MAZE_COLOR } from '../../../constants'
import { InfoTextBox } from '../../atoms'
import { MobileSwiperBox, WebSwiperBox } from '..'

const LegalCase = ({ categoryBoxHeight, caseInfo, description, isMobile = false, list, isVideo = false }) => {
  return (
    <ContainerDiv
      $marginTop={categoryBoxHeight - 100}
      style={{ padding: isMobile ? '40px 0px' : isVideo ? '80px 0px' : '170px 0px 80px' }}
    >
      <InfoTextBox
        color={MAZE_COLOR.WHITE}
        caseInfo={caseInfo}
        description={description}
        isMobile={isMobile}
        style={{ marginBottom: isMobile ? '32px' : '40px' }}
      />
      {isMobile ? (
        <MobileSwiperBox list={list} isVideo={isVideo} isMobile={isMobile} />
      ) : (
        <WebSwiperBox list={list} isVideo={isVideo} isMobile={isMobile} />
      )}
    </ContainerDiv>
  )
}

export default LegalCase

const ContainerDiv = styled.div`
  background: linear-gradient(to right, #15bdc8, #86e983);
  width: 100%;
  margin-top: ${({ $marginTop }) => `${$marginTop}px`};

  @media (max-width: ${BREAK_POINT.MOBILE}px) {
    margin-top: 0;
  }
`
