//* react core

//* external
import styled from 'styled-components'
import { useLocation, useNavigate } from 'react-router-dom'

//* internal
import { HeaderMenuItem } from '../atoms'
import { BREAK_POINT, MENU, ROUTES } from '../../constants'
import { VALTIO } from '../../constants/valtio'

const HeaderMenuList = ({ isScroll }) => {
  const navigate = useNavigate()
  const { pathname } = useLocation()

  const handleMenuClick = menuitem => {
    navigate(menuitem.route)

    if (!window.location.pathname.includes(ROUTES.CASE_VIDEO) && menuitem.route !== ROUTES.CASE_LIST) {
      VALTIO.IS_SEARCHING.isSearching = false
      VALTIO.INPUT_VALUE_RESET.isReset = true
    }
  }

  return (
    <HeaderMenuListDiv>
      {MENU.map(menuitem => (
        <HeaderMenuItem
          key={menuitem.name}
          isScroll={isScroll}
          itemName={menuitem.name}
          selected={pathname === menuitem.route}
          onClick={() => {
            handleMenuClick(menuitem)
          }}
        />
      ))}
    </HeaderMenuListDiv>
  )
}

export default HeaderMenuList

const HeaderMenuListDiv = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 20px;

  @media (max-width: ${BREAK_POINT.PC_1280}px) {
    gap: 20px;
  }
`
