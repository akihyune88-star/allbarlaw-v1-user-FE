//* react core
import { useEffect, useState } from 'react'
import { useLocation, useNavigate, useParams } from 'react-router-dom'

//* external
import styled, { css } from 'styled-components'

//* internal
import { SearchInput } from '../atoms'
import { HeaderMenuList, MobileMenu } from '../molecules'
import { BREAK_POINT, MAZE_COLOR, MEDIA_QUERY, ROUTES } from '../../constants'
import { AllBarLawLogoMid, SearchGrayIcon } from '../../assets/icons'
import { useMediaQuery } from '../../hooks'
import { VALTIO } from '../../constants/valtio'

const Header = () => {
  const [isScroll, setIsScroll] = useState(false)
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const { isMobile } = useMediaQuery()

  const handleSearchIconClick = () => {
    VALTIO.INPUT_FOCUS.isInputFocused = true
    navigate(ROUTES.SEARCH)
  }

  const goMainHandler = () => {
    navigate(ROUTES.MAIN)
  }

  const scrollHandler = () => {
    if (window.scrollY > 10) {
      setIsScroll(true)
    } else {
      setIsScroll(false)
    }
  }

  useEffect(() => {
    if (pathname.slice(0, pathname.lastIndexOf('/')) === ROUTES.CASE_DETAIL || pathname === ROUTES.SEARCH) {
      return setIsScroll(true)
    } else {
      setIsScroll(false)
      document.addEventListener('scroll', scrollHandler)

      return () => {
        document.removeEventListener('scroll', scrollHandler)
      }
    }
  }, [pathname])

  if (pathname === ROUTES.SEARCH && isMobile) return null

  return (
    <BorderBottomDiv $isScroll={isScroll}>
      {isMobile ? (
        <>
          <HeaderDiv style={{ padding: '8px 20px' }}>
            <AllBarLawLogoMid
              width={74}
              height={26}
              color={isScroll ? MAZE_COLOR.MAIN_GREEN : MAZE_COLOR.WHITE}
              onClick={goMainHandler}
              style={{ cursor: 'pointer' }}
            />
            <SearchGrayIcon
              style={{ cursor: 'pointer' }}
              color={isScroll ? MAZE_COLOR.MAIN_GREEN : MAZE_COLOR.WHITE}
              onClick={handleSearchIconClick}
            />
          </HeaderDiv>
          <MobileMenu isScroll={isScroll} />
        </>
      ) : (
        <HeaderDiv $isScroll={isScroll} style={{ padding: '20px 64px' }}>
          <>
            <LeftWrapperDiv>
              <AllBarLawLogoMid
                color={isScroll ? MAZE_COLOR.MAIN_GREEN : MAZE_COLOR.WHITE}
                onClick={goMainHandler}
                style={{ cursor: 'pointer' }}
              />
              <HeaderMenuList isScroll={isScroll} />
            </LeftWrapperDiv>
            <SearchInput isScroll={isScroll} />
          </>
        </HeaderDiv>
      )}
    </BorderBottomDiv>
  )
}

export default Header

const BorderBottomDiv = styled.div`
  position: fixed;
  z-index: 50;
  width: 100%;
  border-bottom: 1px solid ${MAZE_COLOR.GREY100};

  ${({ $isScroll }) =>
    $isScroll
      ? css`
          background-color: ${MAZE_COLOR.WHITE};
        `
      : css`
          background-color: transparent;
          border-bottom: 1px solid rgba(255, 255, 255, 0.2);
        `}
`

const HeaderDiv = styled.div`
  max-width: 1280px;
  height: 64px;
  display: flex;
  margin: 0 auto;
  justify-content: space-between;
  align-items: center;

  ${({ $isScroll }) =>
    !$isScroll &&
    css`
      color: ${MAZE_COLOR.WHITE};
    `}

  ${MEDIA_QUERY.mobile} {
    height: 42px;
  }
`

const LeftWrapperDiv = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 40px;
`
