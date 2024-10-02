import React, { useEffect, useState } from 'react'
import { styled } from 'styled-components'
import { MAZE_COLOR, MAZE_FONT, MEDIA_QUERY, ROUTES } from '../../constants'
import { AIRecommendation } from '../molecules'
import { useLocation } from 'react-router-dom'
import { useParamValtio } from '../../hooks'
import { throttle } from 'lodash' // lodash에서 throttle 함수 가져오기

const PageInfo = ({ imageUrl, titleText, descText, style }) => {
  const { expand } = useParamValtio()
  const { pathname } = useLocation()
  const [isSticky, setIsSticky] = useState(false)
  const isBlog = pathname === ROUTES.CASE_LIST
  const isList = pathname === ROUTES.CASE_VIDEO || pathname === ROUTES.CASE_LIST

  useEffect(() => {
    const handleScroll = throttle(() => {
      setIsSticky(window.scrollY > 60)
    }, 100) // 100ms 간격으로 호출

    window.addEventListener('scroll', handleScroll)

    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  return (
    <ContainerDiv $imageUrl={imageUrl} style={style} $isOpen={expand} $isBlog={isBlog} $isSticky={isSticky}>
      {!isSticky && (
        <>
          <TitleP>{titleText}</TitleP>
          <DescP>{descText}</DescP>
        </>
      )}
      {isList && <AIRecommendation isSticky={isSticky} />}
    </ContainerDiv>
  )
}

const ContainerDiv = styled.div`
  width: 100%;
  height: ${({ $isOpen, $isBlog, $isSticky }) =>
    $isOpen ? ($isBlog ? '550px' : '580px') : $isSticky ? '60px' : '404px'};
  display: flex;
  flex-direction: column;
  justify-content: center;
  background-image: url(${({ $imageUrl }) => $imageUrl});
  background-size: cover;
  padding-top: 60px;
  position: relative;
  position: ${({ $isSticky }) => ($isSticky ? 'sticky' : 'relative')};
  top: ${({ $isSticky }) => ($isSticky ? '31px' : 'unset')};
  transition: top 0.3s ease;

  ${MEDIA_QUERY.mobile} {
    height: ${({ $isOpen, $isBlog, $isSticky }) =>
      $isOpen ? ($isBlog ? '520px' : '660px') : $isSticky ? '50px' : '257px'};
    top: ${({ $isSticky }) => ($isSticky ? '25px' : 'unset')};
    padding-top: 110px;
  }
`
const TitleP = styled.p`
  ${MAZE_FONT.HEADING_LG_24B};
  color: ${MAZE_COLOR.WHITE};
  text-align: center;

  ${MEDIA_QUERY.mobile} {
    font-size: 18px;
  }
`

const DescP = styled.p`
  ${MAZE_FONT.BODY_LG_18M};
  color: ${MAZE_COLOR.WHITE};
  text-align: center;
  margin-top: 24px;
  white-space: pre-wrap;

  ${MEDIA_QUERY.mobile} {
    font-size: 12px;
    margin-top: 8px;
  }
`

export default PageInfo
