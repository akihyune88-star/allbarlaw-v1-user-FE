//* react core

//* external
import styled, { css } from 'styled-components'

//* internal
import { AllBarLawLogoMid, CloseIcon } from '../../../assets/icons'
import { MAZE_COLOR, MAZE_FONT, MENU } from '../../../constants'
import { useLocation, useNavigate } from 'react-router-dom'
import { VALTIO } from '../../../constants/valtio'

const MobileMenu = ({ isScroll }) => {
  const navigate = useNavigate()
  const { pathname } = useLocation()

  const handleMenuClick = route => {
    VALTIO.SEARCH_VALUE.searchValue = ''
    sessionStorage.removeItem('searchValue')
    navigate(route)
  }

  return (
    <DrawerContainerDiv>
      {MENU.map(menuItem => (
        <MenuItemDiv
          key={menuItem.id}
          onClick={() => handleMenuClick(menuItem.route)}
          $isScroll={isScroll}
          $isSelected={pathname === menuItem.route}
        >
          {menuItem.name}
        </MenuItemDiv>
      ))}
    </DrawerContainerDiv>
  )
}

const DrawerContainerDiv = styled.div`
  width: 100%;
  display: flex;
  justify-content: space-around;
  align-items: center;
  position: relative;
  bottom: -1px;
`

const MenuItemDiv = styled.div`
  cursor: pointer;
  padding: 10px 30px;
  white-space: nowrap;

  ${({ $isSelected }) =>
    $isSelected
      ? css`
          ${MAZE_FONT.BODY_SM_16B};
          border-bottom: 1px solid;
        `
      : css`
          ${MAZE_FONT.BODY_SM_16M};
        `}

  color: ${({ $isScroll }) => !$isScroll && MAZE_COLOR.WHITE};
`

export default MobileMenu
