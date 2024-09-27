//* react core
import { useRef } from 'react'

//* external
import styled from 'styled-components'

//* internal
import { BREAK_POINT, MAZE_COLOR } from '../../constants'
import { FooterTop, MobileFooterBottom, WebFooterBottom } from '../atoms'
import { useMediaQuery } from '../../hooks'
import HistoryBox from './HistoryBox'

const Footer = () => {
  const { isMobile } = useMediaQuery()
  const footerRef = useRef()

  return (
    <ContainerDiv ref={footerRef}>
      <HistoryBox footerRef={footerRef} />
      <InnerContainerDiv>
        <FooterTop />
        {isMobile ? <MobileFooterBottom /> : <WebFooterBottom />}
      </InnerContainerDiv>
    </ContainerDiv>
  )
}

export default Footer

const ContainerDiv = styled.div`
  width: 100%;
  color: ${MAZE_COLOR.WHITE};
  background-color: #464646;
  position: relative;
`

const InnerContainerDiv = styled.div`
  max-width: 1280px;
  margin: 0 auto;
  padding: 75px 40px;

  @media (max-width: ${BREAK_POINT.MOBILE}px) {
    padding: 40px 24px;
  }
`
