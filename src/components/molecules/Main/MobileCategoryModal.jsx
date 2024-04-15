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
  }, [isOpen])
  return (
    <>
      <BackdropDiv $isOpen={isOpen} onClick={onClose} />
      <ModalContainerDiv $isOpen={isOpen}>
        <HeaderWrapperDiv>
          <p style={MAZE_FONT.CAPTION_LG_14B}>분야를 선택하세요.</p>
        </HeaderWrapperDiv>
        <CategoryTable onClose={onClose} contentref={contentref} />
        <CloseButton onClick={onClose} style={{ cursor: 'pointer' }}>
          닫기
        </CloseButton>
      </ModalContainerDiv>
    </>
  )
}

export default MobileCategoryModal

const BackdropDiv = styled.div`
  position: fixed;
  background-color: ${MAZE_COLOR.BLACK};
  opacity: 0.4;
  left: 0;
  top: 0;
  width: 100%;
  height: 100%;
  overflow: hidden;
  z-index: 100;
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
  position: fixed;
  bottom: 0px;
  right: 50%;
  transform: translateX(50%);
  width: calc(100% - 24px);
  height: 90%;
  overflow: hidden;
  border-top-left-radius: 8px;
  border-top-right-radius: 8px;
  background-color: ${MAZE_COLOR.WHITE};
  z-index: 1000;
  transition: visibility 0.5s ease-out;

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
`

const HeaderWrapperDiv = styled.div`
  text-align: center;
  padding: 16px 20px;
  position: sticky;
  top: 0;
  background-color: ${MAZE_COLOR.WHITE};
  border-bottom: 1px solid ${MAZE_COLOR.GREY50};
`

const CloseButton = styled.button`
  ${MAZE_FONT.CAPTION_LG_14B};
  width: 100%;
  padding: 16px;
  border-top: 1px solid ${MAZE_COLOR.GREY50};
  position: relative;
  top: -2px;
`
