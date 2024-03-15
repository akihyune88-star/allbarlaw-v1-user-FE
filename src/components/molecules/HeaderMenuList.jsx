//* react core

//* external
import styled from 'styled-components'
import { useNavigate, useLocation } from 'react-router-dom'

//* internal
import { HeaderMenuItem } from '../atoms'
import { BREAK_POINT, MENU } from '../../constants'
import { VALTIO } from '../../constants/valtio'

const HeaderMenuList = () => {
  const location = useLocation()
  const { pathname } = location

  const navigate = useNavigate()

  const handleMenuClick = menuitem => {
    navigate(menuitem.route)
    // VALTIO.SEARCH_VALUE.searchValue = ''
    VALTIO.IS_SEARCHING.isSearching = false
    VALTIO.INPUT_VALUE_RESET.isReset = true
  }

  return (
    <HeaderMenuListDiv>
      {MENU.map(menuitem => (
        <HeaderMenuItem
          key={menuitem.name + menuitem.id}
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
  gap: 40px;

  @media (max-width: ${BREAK_POINT.PC_1280}px) {
    gap: 20px;
  }
`
