//* react core

//* external
import styled from 'styled-components'
import { useNavigate } from 'react-router-dom'

//* internal
import { HeaderMenuItem } from '../atoms'
import { BREAK_POINT, MENU, ROUTES } from '../../constants'
import { useState } from 'react'

const HeaderMenuList = () => {
  const [selectedMenu, setSelectedMenu] = useState(-1)
  const navigation = useNavigate()

  return (
    <HeaderMenuListDiv>
      {MENU.map(menuitem => (
        <HeaderMenuItem
          key={menuitem.name + menuitem.index}
          itemName={menuitem.name}
          selected={selectedMenu === menuitem.index}
          onClick={() => {
            setSelectedMenu(menuitem.index)
            // navigation.navigate(menuitem.route)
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
