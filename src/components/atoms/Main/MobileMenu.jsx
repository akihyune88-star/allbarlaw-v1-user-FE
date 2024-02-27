//* react core
import { useEffect, useState } from 'react'

//* external
import styled from 'styled-components'

//* internal
import { AllBarLawLogoMid, CloseIcon } from '../../../assets/icons'
import { MAZE_COLOR, MAZE_FONT, MENU } from '../../../constants'

const MobileMenu = ({ isOpen, onClose }) => {
  return (
    <DrawerContainerDiv $isOpen={isOpen}>
      <HeaderWrapperDiv>
        <AllBarLawLogoMid />
        <CloseIcon onClick={onClose} style={{ cursor: 'pointer' }} />
      </HeaderWrapperDiv>
      <MenuItemWrapperDiv>
        {MENU.map((menuItem, idx) => (
          <MenuItemDiv key={menuItem.name + idx}>{menuItem.name}</MenuItemDiv>
        ))}
      </MenuItemWrapperDiv>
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

const MenuItemWrapperDiv = styled.div`
  display: flex;
  flex-direction: column;
  padding: 32px;
  gap: 18px;
`

const MenuItemDiv = styled.div`
  ${MAZE_FONT.HEADING_SM_20B}
  font-weight: 700;
  cursor: pointer;
`

export default MobileMenu
