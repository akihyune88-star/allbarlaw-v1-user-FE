//* react core

//* external
import styled, { keyframes } from 'styled-components'

//* internal
import { MAZE_COLOR, MAZE_FONT } from '../../../constants'
import { CloseIcon } from '../../../assets/icons'
import { CategoryTable } from '../../atoms'

const MobileCategoryModal = ({ isOpen, onClose, selectedCategoryId }) => {
  return (
    <>
      <BackdropDiv $isOpen={isOpen} onClick={onClose} />
      <ModalContainerDiv $isOpen={isOpen}>
        <HeaderWrapperDiv>
          <div style={{ ...MAZE_FONT.CAPTION_LG_14B, fontWeight: '700' }}>분야를 선택하세요.</div>
          <CloseIcon onClick={onClose} style={{ cursor: 'pointer' }} />
        </HeaderWrapperDiv>
        <CategoryTable selectedCategoryId={selectedCategoryId} />
      </ModalContainerDiv>
    </>
  )
}

export default MobileCategoryModal

const BackdropDiv = styled.div`
  display: ${({ $isOpen }) => ($isOpen ? 'block' : 'none')};
  position: fixed;
  background-color: ${MAZE_COLOR.BLACK};
  opacity: 0.4;
  left: 0;
  top: 0;
  width: 100%;
  height: 100%;
  overflow: hidden;
  z-index: 2;
`

const bottomToTop = keyframes`
  from {
    bottom: -100%;
  }
  to {
    bottom: 0;
  }
`

const ModalContainerDiv = styled.div`
  width: 100%;
  height: 91%;
  display: ${({ $isOpen }) => ($isOpen ? 'flex' : 'none')};
  flex-direction: column;
  align-items: center;
  position: fixed;
  bottom: 0px;
  right: 12px;
  width: calc(100% - 24px);
  border-radius: 8px;
  background-color: ${MAZE_COLOR.WHITE};
  z-index: 3;

  animation: ${bottomToTop} 0.5s ease-in-out;
`

const HeaderWrapperDiv = styled.div`
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 20px;
`
