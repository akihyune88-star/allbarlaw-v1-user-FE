//* react core

//* external
import styled from 'styled-components'
import { useNavigate } from 'react-router-dom'

//* internal
import { HeaderMenuItem } from '../atoms'
import { BREAK_POINT, MENU } from '../../constants'
import { useState } from 'react'
import { VALTIO } from '../../constants/valtio'

const HeaderMenuList = () => {
  const [selectedMenu, setSelectedMenu] = useState(0)
  const navigate = useNavigate()

  const handleMenuClick = menuitem => {
    setSelectedMenu(menuitem.id)
    navigate(menuitem.route)
    VALTIO.SEARCH_VALUE.searchValue = ''
    VALTIO.INPUT_VALUE_RESET.isReset = true
  }

  return (
    <HeaderMenuListDiv>
      {MENU.map(menuitem => (
        <HeaderMenuItem
          key={menuitem.name + menuitem.id}
          itemName={menuitem.name}
          selected={selectedMenu === menuitem.id}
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
