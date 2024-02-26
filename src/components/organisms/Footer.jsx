//* react core
import { useEffect, useState } from 'react'

//* external
import styled from 'styled-components'

//* internal
import { BREAK_POINT, MAZE_COLOR } from '../../constants'
import { FooterBottomWeb, FooterBottomMobile, FooterTop } from '../atoms'

const Footer = () => {
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth
      setIsMobile(width <= BREAK_POINT.MOBILE)
    }

    window.addEventListener('resize', handleResize)
    handleResize()

    return () => {
      window.removeEventListener('resize', handleResize)
    }
  }, [])

  return (
    <ContainerDiv>
      <FooterTop />
      {isMobile ? <FooterBottomMobile /> : <FooterBottomWeb />}
    </ContainerDiv>
  )
}

export default Footer

const ContainerDiv = styled.div`
  background-color: #464646;
  width: 100%;
  display: flex;
  flex-direction: column;
  padding: 75px 120px;
  color: ${MAZE_COLOR.WHITE};
  font-family: Pretendard;
  bottom: 0px;
  position: absolute;

  @media (max-width: ${BREAK_POINT.MOBILE}px) {
    padding: 40px 24px;
  }
`
