//* react core
import { useEffect, useRef } from 'react'

//* external
import styled, { css, keyframes } from 'styled-components'

//* internal
import { MAZE_COLOR, MAZE_FONT } from '../../../constants'
import { CloseIcon } from '../../../assets/icons'
import { CategoryTable } from '../../atoms'
import { useBodyOverflow } from '../../../hooks'

const MobileCategoryModal = ({ isOpen, onClose }) => {
  useBodyOverflow(isOpen)

  const contentref = useRef(null)
  useEffect(() => {
    contentref.current.scrollTop = -100
    console.log('isOpen', isOpen)
  }, [isOpen])
  return (
    <>
      <BackdropDiv $isOpen={isOpen} onClick={onClose} />
      <ModalContainerDiv $isOpen={isOpen}>
        <HeaderWrapperDiv>
          <div style={{ ...MAZE_FONT.CAPTION_LG_14B, fontWeight: '700' }}>분야를 선택하세요.</div>
          <CloseIcon onClick={onClose} style={{ cursor: 'pointer' }} />
        </HeaderWrapperDiv>
        <CategoryTable onClose={onClose} contentref={contentref} />
      </ModalContainerDiv>
    </>
  )
}

export default MobileCategoryModal

const BackdropDiv = styled.div`
  /* display: ${({ $isOpen }) => ($isOpen ? 'block' : 'none')}; */
  position: fixed;
  background-color: ${MAZE_COLOR.BLACK};
  opacity: 0.4;
  left: 0;
  top: 0;
  width: 100%;
  height: 100%;
  overflow: hidden;
  z-index: 2;
  ${({ $isOpen }) =>
    $isOpen
      ? css`
          visibility: visible;
        `
      : css`
          visibility: hidden;
        `}
  transition: visibility 0.4s ease-out;
`

const bottomToTop = keyframes`
  from {
    bottom: -100%;
  }
  to {
    bottom: 0;
  }
`

const TopToBottom = keyframes`
  from {
    bottom: 0;
  }
  to {
    bottom: -100%;
  }
`

const ModalContainerDiv = styled.div`
  width: 100%;
  height: 91%;
  overflow-y: scroll;
  flex-direction: column;
  align-items: center;
  position: fixed;
  bottom: 0px;
  right: 12px;
  width: calc(100% - 24px);
  border-radius: 8px;
  background-color: ${MAZE_COLOR.WHITE};
  z-index: 3;
  ${({ $isOpen }) =>
    $isOpen
      ? css`
          animation: ${bottomToTop} 0.5s ease-in-out;
          visibility: visible;
        `
      : css`
          animation: ${TopToBottom} 0.5s ease-in-out;
          visibility: hidden;
        `}
  transition: visibility 0.5s ease-out;
`

const HeaderWrapperDiv = styled.div`
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 20px;
  position: sticky;
  top: 0;
  background-color: #fff;
  border-bottom: 1px solid ${MAZE_COLOR.GREY50};
`
