import { MAZE_COLOR, MAZE_FONT, MEDIA_QUERY, ROUTES } from '../../../constants'
import { ChevronExpand } from '../../../assets/icons'
import { useMediaQuery, useParamValtio } from '../../../hooks'
import AICaseTag from './AICaseTag'
import { useLocation } from 'react-router-dom'
import styled, { keyframes, css } from 'styled-components'
import { VALTIO } from '../../../constants/valtio'
import { useEffect } from 'react'

const AIRecommendation = ({ isSticky }) => {
  const { expand } = useParamValtio()
  const { isMobile } = useMediaQuery()
  const { pathname } = useLocation()

  const isBlog = pathname === ROUTES.CASE_LIST
  const iconSize = isMobile ? 20 : 30
  const expandKey = isBlog ? 'CASE_LIST' : 'CASE_VIDEO'

  const toggleSlide = () => {
    if (expand) {
      // 애니메이션 시간이 지나면 DOM에서 제거
      setTimeout(() => {
        VALTIO[expandKey].expand = false
      }, 200)
    } else {
      // window.scrollTo(0, 0)
      VALTIO[expandKey].expand = true
    }
  }

  let scrolling

  const scrollHandler = () => {
    if (!!scrolling) {
      VALTIO[expandKey].expand = false
    }

    //* 일정시간(250ms) 뒤에 스크롤 동작 멈춤을 감지
    clearTimeout(scrolling)

    scrolling = setTimeout(() => {
      scrolling = undefined
    }, 250)
  }

  useEffect(() => {
    document.addEventListener('scroll', scrollHandler)

    return () => {
      document.removeEventListener('scroll', scrollHandler)
    }
  }, [pathname])

  return (
    <>
      {expand ? (
        <SlideUpContainerDiv $isOpen={expand} $isBlog={isBlog}>
          <ToggleDiv onClick={toggleSlide} $isOpen={expand}>
            <div>AI 추천 닫기</div>
            <StyledChevron>
              <ChevronExpand
                width={iconSize}
                height={iconSize}
                style={{
                  transition: 'transform 0.3s ease',
                  transform: 'rotate(180deg)',
                }}
              />
            </StyledChevron>
          </ToggleDiv>
          <SeparatorDiv />
          <AICaseTag />
        </SlideUpContainerDiv>
      ) : (
        <ToggleDiv onClick={toggleSlide} $isOpen={expand} $isSticky={isSticky}>
          <div>{isMobile ? 'AI 추천 열기' : 'AI 추천으로 맞춤형 스토리를 살펴보세요!'}</div>
          <StyledChevron>
            <ChevronExpand
              width={iconSize}
              height={iconSize}
              style={{
                transition: 'transform 0.3s ease',
                transform: expand ? 'rotate(180deg)' : 'rotate(0deg)',
              }}
            />
          </StyledChevron>
        </ToggleDiv>
      )}
    </>
  )
}

const slideIn = keyframes`
  0% {
    transform: translateY(20%); 
    opacity: 0;
  }
  100% {
    transform: translateY(0);
    opacity: 1; 
  }
`

const slideUp = keyframes`
  0% {
    transform: translateY(10%);
    opacity: 0;
  }
  100% {
    transform: translateY(0);
    opacity: 1;
  }
`

const slideDown = keyframes`
  0% {
    transform: translateY(0);
    opacity: 1;
  }
  100% {
    transform: translateY(1%); 
    opacity: 0; 
  }
`

const bounceAnimation = keyframes`
  0%, 100% {
    transform: translateY(5px); 
  }
  50% {
    transform: translateY(-3px); 
  }
`

const ToggleDiv = styled.div`
  ${MAZE_FONT.HEADING_SM_20M}
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  position: ${({ $isOpen, $isSticky }) => ($isOpen ? 'block' : $isSticky ? 'sticky' : 'absolute')};
  left: 0;
  bottom: 0;
  padding: 8.5px 0;
  color: ${MAZE_COLOR.WHITE};
  background: ${({ $isOpen }) => ($isOpen ? 'transparent' : 'linear-gradient(0deg, #86E983 -57.74%, #15BDC8 193.45%)')};
  cursor: pointer;
  border-top-right-radius: 32px;
  border-top-left-radius: 32px;
  gap: 10px;
  animation: ${slideIn} 0.5s ease-out forwards;
  z-index: 90;

  ${MEDIA_QUERY.mobile} {
    font-size: 12px;
    padding: 8px 0;
    border-top-right-radius: 18px;
    border-top-left-radius: 18px;
    gap: 5px;
  }
`

const SeparatorDiv = styled.div`
  margin: 0 45px;
  height: 1px;
  background: ${MAZE_COLOR.WHITE};

  ${MEDIA_QUERY.mobile} {
    margin: 0 20px;
  }
`

const SlideUpContainerDiv = styled.div`
  position: absolute;
  bottom: ${({ $isOpen }) => ($isOpen ? '0' : '-100%')};
  left: 0;
  width: 100%;
  display: flex;
  flex-direction: column;
  background: linear-gradient(0deg, #86e983 -57.74%, #15bdc8 193.45%);
  transition: bottom 0.5s ease;
  padding-bottom: 70px;
  border-top-right-radius: 32px;
  border-top-left-radius: 32px;
  box-shadow: 0 -2px 10px rgba(0, 0, 0, 0.2);
  z-index: 90;

  ${({ $isOpen }) =>
    $isOpen
      ? css`
          animation: ${slideUp} 0.6s cubic-bezier(0.23, 1, 0.32, 1);
        `
      : css`
          animation: ${slideDown} 0.3s cubic-bezier(0.23, 1, 0.32, 1) forwards;
        `}

  ${MEDIA_QUERY.mobile} {
    padding-bottom: 0px;
    border-top-right-radius: 18px;
    border-top-left-radius: 18px;
  }
`

const StyledChevron = styled.div`
  display: inline-block;
  animation: ${bounceAnimation} 1s ease-in-out infinite;
`

export default AIRecommendation
