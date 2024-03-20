//* react core
import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

//* external
import styled from 'styled-components'

//* internal
import { SearchInput } from '../atoms'
import { HeaderMenuList, MobileMenu } from '../molecules'
import { BREAK_POINT, MAZE_COLOR, ROUTES } from '../../constants'
import { AllBarLawLogoMid, MenuIcon, SearchGrayIcon } from '../../assets/icons'
import { useMediaQuery } from '../../hooks'
import { VALTIO } from '../../constants/valtio'

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const location = useLocation()
  const navigate = useNavigate()
  const { isMobile } = useMediaQuery()

  const handleMenuOpen = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen)
  }

  const handleSearchIconClick = () => {
    VALTIO.INPUT_FOCUS.isInputFocused = true
    navigate(ROUTES.SEARCHMOBILE)
  }

  if (location.pathname === ROUTES.SEARCHMOBILE) return null

  return (
    <HeaderDiv>
      {isMobile ? (
        <>
          {isMobileMenuOpen && <MobileMenu isOpen={isMobileMenuOpen} onClose={() => setIsMobileMenuOpen(false)} />}
          <MenuIcon onClick={handleMenuOpen} style={{ cursor: 'pointer' }} />
          <AllBarLawLogoMid width={74} height={26} color={MAZE_COLOR.MAIN_GREEN} />
          <SearchGrayIcon style={{ cursor: 'pointer' }} onClick={handleSearchIconClick} />
        </>
      ) : (
        <>
          <LeftWrapperDiv>
            <AllBarLawLogoMid color={MAZE_COLOR.MAIN_GREEN} />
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
