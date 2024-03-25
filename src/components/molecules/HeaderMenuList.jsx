//* react core

//* external
import styled from 'styled-components'
import { useNavigate } from 'react-router-dom'

//* internal
import { HeaderMenuItem } from '../atoms'
import { BREAK_POINT, MENU, ROUTES } from '../../constants'
import { VALTIO } from '../../constants/valtio'

const HeaderMenuList = () => {
  const navigate = useNavigate()

  const handleMenuClick = menuitem => {
    navigate(menuitem.route)

    if (!window.location.pathname.includes(ROUTES.CASE_VIDEO) && menuitem.route !== ROUTES.CASE_LIST) {
      VALTIO.IS_SEARCHING.isSearching = false
      VALTIO.INPUT_VALUE_RESET.isReset = true
    }
  }

  const checkSelected = (id, route) => {
    if (id === 0 || id === 3) {
      return window.location.pathname === route
    } else if (id === 1) {
      return window.location.pathname.includes(ROUTES.CASE_LIST)
    } else if (id === 2) {
      return window.location.pathname.includes(ROUTES.CASE_VIDEO)
    }
  }

  return (
    <HeaderMenuListDiv>
      {MENU.map(menuitem => (
        <HeaderMenuItem
          key={menuitem.name}
          itemName={menuitem.name}
          selected={checkSelected(menuitem.id, menuitem.route)}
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
  gap: 40px;

  @media (max-width: ${BREAK_POINT.PC_1280}px) {
    gap: 20px;
  }
`
