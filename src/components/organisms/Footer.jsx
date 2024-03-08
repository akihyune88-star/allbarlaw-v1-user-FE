//* react core
import { useEffect, useState } from 'react'

//* external
import styled from 'styled-components'

//* internal
import { BREAK_POINT, MAZE_COLOR } from '../../constants'
import { FooterTop, MobileFooterBottom, WebFooterBottom } from '../atoms'
import { useMediaQuery } from '../../hooks'

const Footer = () => {
  const { isMobile } = useMediaQuery()

  return (
    <ContainerDiv>
      <FooterTop />
      {isMobile ? <MobileFooterBottom /> : <WebFooterBottom />}
    </ContainerDiv>
  )
}

export default Footer

const ContainerDiv = styled.div`
  width: 100%;
  padding: 75px 120px;
  color: ${MAZE_COLOR.WHITE};
  background-color: #464646;

  @media (max-width: ${BREAK_POINT.MOBILE}px) {
    padding: 40px 24px;
  }
`
