//* react core

//* external
import styled from 'styled-components'

//* internal
import { AllBarLawLogoMid, CloseIcon } from '../../../assets/icons'
import { MAZE_COLOR, MAZE_FONT, MENU } from '../../../constants'
import { useNavigate } from 'react-router-dom'
import { VALTIO } from '../../../constants/valtio'

const MobileMenu = ({ isOpen, onClose }) => {
  const navigate = useNavigate()

  const handleMenuClick = route => {
    VALTIO.SEARCH_VALUE.searchValue = ''
    onClose()
    navigate(route)
  }

  return (
    <DrawerContainerDiv $isOpen={isOpen}>
      <HeaderWrapperDiv>
        <AllBarLawLogoMid color={MAZE_COLOR.MAIN_GREEN} />
        <CloseIcon onClick={onClose} style={{ cursor: 'pointer' }} />
      </HeaderWrapperDiv>
      <div style={{ padding: '32px' }}>
        {MENU.map((menuItem, idx) => (
          <MenuItemDiv key={menuItem.name + idx} onClick={() => handleMenuClick(menuItem.route)}>
            {menuItem.name}
          </MenuItemDiv>
        ))}
      </div>
    </DrawerContainerDiv>
  )
}

const DrawerContainerDiv = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background-color: ${MAZE_COLOR.WHITE};
  display: ${({ $isOpen }) => ($isOpen ? 'flex' : 'none')};
  flex-direction: column;
  z-index: 2;
`

const HeaderWrapperDiv = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 20px;
  border-bottom: 1px solid ${MAZE_COLOR.GREY50};
`

const MenuItemDiv = styled.div`
  ${MAZE_FONT.HEADING_SM_20B}
  cursor: pointer;
  margin-top: 18px;

  &:first-child {
    margin-top: 0px;
  }
`

export default MobileMenu
