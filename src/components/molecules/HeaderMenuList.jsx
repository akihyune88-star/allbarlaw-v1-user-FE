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
    VALTIO.CASE_LIST.subcategoryId = 0
    VALTIO.CASE_VIDEO.subcategoryId = 0
    navigate(menuitem.route)

    if (menuitem !== ROUTES.SEARCH) {
      VALTIO.IS_SEARCHING.isSearching = false
      VALTIO.SEARCH_VALUE.searchValue = ''
      sessionStorage.removeItem('searchValue')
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
  /* z-index: 91; */
`
