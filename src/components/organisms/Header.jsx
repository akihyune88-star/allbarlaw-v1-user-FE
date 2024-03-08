//* react core
import { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

//* external
import styled from 'styled-components'

//* internal
import { LogoBox, SearchInput } from '../atoms'
import { HeaderMenuList, MobileMenu } from '../molecules'
import { BREAK_POINT, ROUTES } from '../../constants'
import { AllBarLawLogoMid, AllBarLawLogoSmall, MenuIcon, SearchGrayIcon } from '../../assets/icons'
import { useMediaQuery } from '../../hooks'

const Header = () => {
  const location = useLocation()
  const navigate = useNavigate()

  // const [isMobile, setIsMobile] = useState(false)
  // const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const handleMenuOpen = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen)
  }

  const { isMobile } = useMediaQuery()

  // useEffect(() => {
  //   const handleResize = () => {
  //     const width = window.innerWidth
  //     setIsMobile(width <= BREAK_POINT.MOBILE)
  //   }

  //   window.addEventListener('resize', handleResize)
  //   handleResize()

  //   return () => {
  //     window.removeEventListener('resize', handleResize)
  //   }
  // }, [])

  if (location.pathname === ROUTES.SEARCHMOBILE) return null

  return (
    <HeaderDiv>
      {isMobile ? (
        <>
          {isMobileMenuOpen && <MobileMenu isOpen={isMobileMenuOpen} onClose={() => setIsMobileMenuOpen(false)} />}
          <MenuIcon onClick={handleMenuOpen} style={{ cursor: 'pointer' }} />
          <AllBarLawLogoSmall />
          <SearchGrayIcon style={{ cursor: 'pointer' }} onClick={() => navigate(ROUTES.SEARCHMOBILE)} />
        </>
      ) : (
        <>
          <LeftWrapperDiv>
            {/* <LogoBox /> */}
            <AllBarLawLogoMid />
            <HeaderMenuList />
          </LeftWrapperDiv>
          <SearchInput />
        </>
      )}
    </HeaderDiv>
  )
}

export default Header

const HeaderDiv = styled.div`
  width: 100%;
  display: flex;
  padding: 20px 6%;
  justify-content: space-between;
  align-items: center;

  @media (max-width: ${BREAK_POINT.MOBILE}px) {
    padding: 12px 4%;
  }
`

const LeftWrapperDiv = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 80px;
`
